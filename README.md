# Photoesthesia

Light and sound are different mediums but share the same language: waves. Photoesthesia is a small system that translates between them. An ESP32 reads light through a photosensor and streams the values over serial. A Python service relays the stream to a React + TypeScript client, where React Three Fiber renders the signal as a live WebGL scene while the Web Audio API renders it sonically. The same signal, expressed two ways.

## Getting Started

### Prerequisites

<!-- List any dependencies or tools needed -->

### Installation

```sh
# Clone the repo
git clone <repo-url>
cd <project-name>

# Install dependencies
<package-manager> install
```

### Background

This project is a rewrite of Sunspot, an earlier exploration of light sensing and visualization. Photoesthesia takes the core idea further: a more robust ESP32 firmware, a streaming Python backend, WebGL visuals via React Three Fiber, and a synthesized audio layer.

### Development

```sh
<dev-command>
```

### Testing

```sh
<test-command>
```

## License

<!-- Specify license or link to LICENSE file -->
