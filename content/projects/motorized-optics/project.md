---
publish: true            # true turns on this project's own page
show_tile: true          # false hides it from the Projects page
order: 1                 # Position on the Projects page

title: "Motorized optics"
fields:
  - "Optomechanics"
  - "Automation"
summary: "I’m designing add-on motors for two common optics mounts, so a computer can make the fine adjustments we now make by hand."

status: "In progress"    # finished or in progress
last_updated: "December 2026"   # Only for work in progress, such as "January 2027"
headline_result: ""      # Save this for a real measurement, such as alignment time or repeatability

role: "Mechanical and electronics design"
dates: "December 2026 – present"
team: "Solo"             # Solo, or who you worked with
tools: "Fusion 360, NodeMCU (ESP8266)"   # Separated by commas
credits: "The KM100 version builds on the open-source Motorized Kinematic Mount (MKM) by L. J. Salazar-Serrano and co-authors."

main_image:              # Also used on the project's tile
  file: "motorized-mounts-overview.png"
  alt: "CAD renders of two optics mounts, each with a blue bracket holding two small motors behind the adjustment knobs"
  caption: "The KC1T version (left) and the KM100 version (right). I designed the blue and yellow parts to be 3D printed."

figures:                 # Add or remove blocks as needed
  - file: "kc1t-03-see-through-bracket.png"
    alt: "KC1T mount on four rods with a see-through blue bracket showing two motors inside"
    caption: "The KC1T bracket, drawn see-through. It clamps to the cage rods and holds both motors in line with the knobs."
  - file: "kc1t-05-section.png"
    alt: "Cutaway view through both motors, couplings and adjusters of the KC1T mount"
    caption: "A cutaway of the KC1T version. A knob moves in or out as it turns, so a small spring in each yellow coupling keeps it connected."
  - file: "km100-03-see-through-plate.png"
    alt: "KM100 mount with a see-through blue plate and yellow adapters showing two motors and their gears"
    caption: "The KM100 version, drawn see-through. One plate carries both motors and hangs on the mount’s two knobs."
  - file: "km100-05-section.png"
    alt: "Cutaway view through both motors, adapters and adjusters of the KM100 mount"
    caption: "A cutaway of the KM100 version. One adapter is fixed to its motor and the other slides, so the knobs can sit at different depths."
  - file: "system-overview.svg"
    alt: "Diagram of a computer, control board, motor driver, motors, optical mount and detector connected in two feedback loops"
    caption: "The plan for the finished system. The control board positions the motors, while the computer reads the light and picks the next move."

video: ""                # Optional link to a short clip

links:                   # Blank links are hidden
  github: "https://github.com/mill0851/motorized-optics"
  models: "https://github.com/mill0851/motorized-optics/tree/main/hardware"
  paper: ""
  other: ""

cleared_to_publish: "Yes, December 2026"   # Note to yourself, never shown: did your advisor or team say yes?
---

## The goal
<!-- 1-2 sentences: what problem were you solving? -->

Aligning an optics setup means turning small knobs by hand, a tiny amount at a time. I want a computer to do that, so it can eventually align our microscope and help find individual quantum dots.

## My approach
<!-- 2-3 sentences: what did you do, and which parts were yours? -->

I designed 3D-printable brackets that hold two small gearmotors in line with a mount’s own knobs, so the mount itself isn’t modified. One version fits the Thorlabs KC1T, which sits in a cage of metal rods, and the other fits the post-mounted KM100. Both use the same electronics, designed to drive the motors and track how far each knob has turned.

## The result
<!-- 1-2 sentences. How long did alignment take by hand, and how long does it take now? -->
<!-- Still in progress? Say what works now and what comes next. -->

The CAD is finished and checked for collisions, and the wiring is designed. Next I’ll print the parts, test them on real mounts, and finish the control code. Automatic alignment comes after that.
