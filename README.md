# Town Clock Tower

A 3D simulation game built with Three.js, featuring a vibrant town centered around a clock tower. Explore the city, interact with NPCs, drive vehicles, visit a farm, and even take to the skies in a plane!

<div align="center">
  <img src="public/screenshots/town.png" alt="Town Square" width="800"/>
</div>

<div align="center">
  <img src="public/screenshots/flight.png" alt="Flight Mode" width="45%" />
  <img src="public/screenshots/gameplay.png" alt="Gameplay View" width="45%" />
</div>

## Features

- **Immersive 3D World**: A detailed town environment with buildings, roads, and a central clock tower.
- **Dynamic Elements**:
  - **Clock Tower**: Functioning clock hands that tell real time.
  - **Day/Night Cycle**: Dynamic lighting and atmosphere.
  - **NPCs**: Citizens walking around the town.
  - **Traffic System**: Vehicles moving along the roads.
- **Interactive Gameplay**:
  - **Character Movement**: Walk, run, and jump freely.
  - **Flyable Plane**: Take off and explore the town from above.
  - **Farm Simulation**: Animals and agriculture areas.
  - **Interactive Objects**: Open doors and detailed environments.

## Controls

### On Foot

| Action          | Key / Input                        |
| :-------------- | :--------------------------------- |
| **Move**        | `W`, `A`, `S`, `D` or Arrow Keys   |
| **Sprint**      | `Shift` (Hold)                     |
| **Jump**        | `Space`                            |
| **Look Around** | Mouse                              |
| **Interact**    | `E` (Open Door), `F` (Enter Plane) |

### In Plane

| Action                | Key / Input                               |
| :-------------------- | :---------------------------------------- |
| **Throttle Up**       | `Space` (Hold)                            |
| **Brake / Slow Down** | `Shift` (Release Space)                   |
| **Pitch Up/Down**     | `W` / `S` or `Up` / `Down` Arrow (In Air) |
| **Roll / Steer**      | `A` / `D` or `Left` / `Right` Arrow       |
| **Yaw / Pitch**       | Mouse Movement                            |
| **Exit Plane**        | `F` (When stopped on ground)              |

**Note:** Click on the game window to lock the pointer for camera control. Press `Esc` to unlock.

## Tech Stack

- **[Three.js](https://threejs.org/)**: 3D Graphics Library.
- **[TypeScript](https://www.typescriptlang.org/)**: Type-safe JavaScript.
- **[Vite](https://vitejs.dev/)**: Next Generation Frontend Tooling.

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/town-clock-tower.git
    cd town-clock-tower
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    bun install
    # or
    yarn install
    ```

### Running the Development Server

Start the local development server:

```bash
npm run dev
# or
bun run dev
# or
yarn dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

To build the project for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## License

This project is open source and available under the [MIT License](LICENSE).
