---
question: "How can we control the light emitted by GaAs quantum dots?"

setup:
  diagram:
    file: "experimental-setup.png"             # Leave blank to use the diagram drawn in the design
    alt: "Diagram of the optical setup: a laser passes through beam splitters to a sample in a 4 kelvin cryostat, and the returning light goes to a camera and a single-photon detector"
    caption: "Illustration of current experimental setup"
  parts:
    - name: "Laser"
      text: "Supplies the light used to excite the dots."
    - name: "Microscope head"
      text: "Focuses the laser onto the sample and collects the light it emits. I’m designing motorized mounts to automate its alignment."
    - name: "Experiment control"
      text: "Coordinates the hardware and measurement sequence."

directions:              # The "Questions we're pursuing" section
  - title: "Pulse engineering"
    question: "How do pulse shape and timing affect the photon statistics of a quantum dot?"
  - title: "Spin control"
    question: "How can we prepare and control a quantum dot’s spin during an optical experiment?"
  - title: "Photonic device design"
    question: "How might a device’s geometry shape the way light leaves the dot and is collected?"

group:                   # Optional. Not in the design yet.
  lab: "Photonic Quantum Technologies Lab"
  advisor: "Alisa Javadi"
  link: "https://sites.google.com/view/photonic-quantum-tech/"

publications:            # Optional. Not in the design yet. Papers, posters and talks.
  - title: ""
    authors: ""
    venue: ""            # Journal or conference
    year: ""
    link: ""
---

## Overview
<!-- 2-3 sentences a non-specialist could follow -->

I study gallium arsenide quantum dots, tiny semiconductor structures that can emit light one photon at a time, as light sources for quantum computing and quantum sensing. Much of my work is building the tools to find, excite, and measure individual dots, from custom lasers and pulse shapers to the algorithms that run the experiments. I also design nanophotonic components that guide light on a chip, a step toward fitting experiments that now fill an optical table onto large photonic circuits.
