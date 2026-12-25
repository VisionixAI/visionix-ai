export const markdownContent = `
# Visionix notes

Visionix reads a video, splits each frame into a grid, and reports which zones contain a person. The CLI prints an on or off signal per zone. It does not control lights, fans, or other hardware.

These notes describe the college project as it actually runs.

## What it does

- Takes a video file path from the \`visionix\` CLI
- Detects pose landmarks with MediaPipe
- Maps those landmarks onto a 3×3 grid
- Marks a zone on while it has been seen recently
- Marks a zone off after a timeout with no sighting

The landing page demo is a sample of that grid. It is not a live camera feed.

## Requirements

- Node.js 18 or newer
- Python 3.7 or newer, with pip
- A video file OpenCV can open, such as H.264 MP4

The package is not on npm. Install from the repository.

## Setup

\`\`\`bash
git clone https://github.com/VisionixAI/visionix.git
cd visionix/cli
npm install
\`\`\`

\`npm install\` creates a virtualenv at \`~/.visionix-venv\` and installs the Python packages listed in \`cli/ml-core/requirements.txt\`. That step can take a few minutes. Logs go to \`~/visionix_postinstall.log\`.

To skip Python setup:

\`\`\`bash
npm install --ignore-scripts
\`\`\`

Install the Python packages later with:

\`\`\`bash
pip3 install -r cli/ml-core/requirements.txt
\`\`\`

or:

\`\`\`bash
node bin/visionix.js setup-ml
\`\`\`

## Commands

Show help:

\`\`\`bash
node bin/visionix.js --help
\`\`\`

Analyze a video:

\`\`\`bash
node bin/visionix.js analyze path/to/video.mp4
\`\`\`

If the CLI is linked with \`npm link\`, the same commands work as \`visionix\`.

## Pipeline

1. The Node CLI checks that the video path exists.
2. It starts the Python entry point and streams stdout to the terminal.
3. Python opens the file with OpenCV.
4. Each frame is converted to RGB and passed to MediaPipe pose.
5. Landmarks are mapped to grid cells.
6. Each cell keeps a last-seen time. After the timeout, the cell is treated as empty.

\`\`\`mermaid
flowchart LR
  A[Video file] --> B[CLI]
  B --> C[OpenCV frames]
  C --> D[MediaPipe pose]
  D --> E[3x3 zones]
  E --> F[On or off per zone]
\`\`\`

## Zone states

| State | Meaning |
| --- | --- |
| On | Landmarks were seen in the zone within the timeout |
| Off | No landmarks in the zone for longer than the timeout |

The timeout exists so a brief miss does not flicker the zone off. It is a hold, not a second detector.

## Limits

- One camera, one frame, a fixed grid
- Occupancy follows pose landmarks, so a person who is mostly out of frame can drop a zone
- No identity, counting, or tracking across cameras
- No device control

## Troubleshooting

| What you see | Likely cause | What to try |
| --- | --- | --- |
| Input video not found | The path is wrong | Pass a relative or absolute path that exists |
| Cannot open video | The file is not a format OpenCV can read | Convert to H.264 MP4 |
| \`ModuleNotFoundError\` for \`cv2\` | The Python env was not installed | Run setup again, or install \`cli/ml-core/requirements.txt\` |
| Analysis starts, then exits | Python failed after launch | Read the traceback in the terminal and \`~/visionix_postinstall.log\` |

## Repositories

- Product code: [VisionixAI/visionix](https://github.com/VisionixAI/visionix)
- This site: [VisionixAI/visionix-ai](https://github.com/VisionixAI/visionix-ai)
`;
