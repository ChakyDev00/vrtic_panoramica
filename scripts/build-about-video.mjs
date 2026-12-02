import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";

// Supply the two original portrait videos in chronological filename order.
// Keep their native width: a landscape export would discard detail before
// the browser crops the video a second time to fit the rounded frame.
const sources = process.argv.slice(2);
if (sources.length !== 2 || sources.some((source) => !existsSync(source))) {
  throw new Error("Usage: node scripts/build-about-video.mjs <15.11.11.mp4> <15.14.03.mp4>");
}

const shots = [
  { source: 0, start: 6.2, duration: 3, label: "Ulazni prostor" },
  { source: 1, start: 22.6, duration: 2.2, label: "Soba za istraživanje" },
  { source: 0, start: 74, duration: 4, label: "Prostor za igru" },
  { source: 1, start: 37.4, duration: 2.4, label: "Kreativni kutak" },
  { source: 0, start: 102.3, duration: 3.3, label: "Trpezarija" },
  { source: 1, start: 26.4, duration: 2.2, label: "Soba za druženje" },
];
const transition = 0.3;
const totalDuration = shots.reduce((total, shot) => total + shot.duration, 0) - shots.length * transition;
const round = (number) => Number(number.toFixed(3));
const output = path.resolve("public/videos/panoramica-about-tour.mp4");
const poster = path.resolve("public/images/panoramica-about-tour-poster.webp");
mkdirSync(path.dirname(output), { recursive: true });
mkdirSync(path.dirname(poster), { recursive: true });

const args = ["-y", "-hide_banner", "-loglevel", "error", "-filter_complex_threads", "2"];
for (const shot of shots) {
  args.push("-ss", String(shot.start), "-t", String(shot.duration), "-i", sources[shot.source]);
}
// Retain one continuous passage of the supplied soundtrack instead of
// cutting the audio at each change of camera angle.
args.push("-ss", "2.8", "-t", String(round(totalDuration + transition)), "-i", sources[1]);

const filters = shots.map((_, index) =>
  `[${index}:v]settb=AVTB,setpts=PTS-STARTPTS,fps=30,crop=576:640:0:224,setsar=1,eq=contrast=1.02:gamma=1.01:saturation=1.02,unsharp=3:3:0.25:3:3:0,format=yuv444p[v${index}]`
);
filters.push("[v0]split=2[first][head]", `[head]trim=duration=${transition},setpts=PTS-STARTPTS,fps=30[loophead]`);
let accumulated = shots[0].duration;
let previous = "first";
for (let index = 1; index < shots.length; index++) {
  const next = `mix${index}`;
  filters.push(`[${previous}][v${index}]xfade=transition=fade:duration=${transition}:offset=${round(accumulated - transition)}[${next}]`);
  accumulated += shots[index].duration - transition;
  previous = next;
}
// Crossfade back into the opening shot, then start the file after the
// overlapped head so the last and first frames continue the same motion.
filters.push(
  `[${previous}][loophead]xfade=transition=fade:duration=${transition}:offset=${round(accumulated - transition)},trim=start=${transition},setpts=PTS-STARTPTS,format=yuv420p[video]`,
  `[6:a]asetpts=PTS-STARTPTS,atrim=duration=${round(totalDuration)},volume=0.75,afade=t=in:d=${transition},afade=t=out:st=${round(totalDuration - transition)}:d=${transition}[sound]`
);
args.push(
  "-filter_complex", filters.join(";"), "-map", "[video]", "-map", "[sound]",
  "-t", String(round(totalDuration)), "-c:v", "libx264", "-preset", "slow", "-crf", "18",
  "-profile:v", "high", "-level:v", "3.1", "-pix_fmt", "yuv420p", "-g", "60",
  "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-movflags", "+faststart", output
);
execFileSync("ffmpeg", args, { stdio: "inherit" });
execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-ss", "0.4", "-i", output, "-frames:v", "1", "-c:v", "libwebp", "-quality", "92", poster], { stdio: "inherit" });
console.log(JSON.stringify({ width: 576, height: 640, duration: round(totalDuration), bytes: statSync(output).size, posterBytes: statSync(poster).size, shots }, null, 2));
