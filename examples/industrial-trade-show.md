# From an industrial trade-show brief to a reception cue card

By [AIfRev LAB](https://aifrev.com/work/iprom-event-skills/).

Use this fictional brief with the `$iprom-booth-layout` skill. All dimensions and staffing figures below are sample inputs.

## Brief

A machine-vision team has a 6 m × 4 m booth with one open aisle frontage. One engineer can demonstrate a recorded inspection at a single screen. One host greets arrivals. Visitors should leave with an annotated image and an option to book a technical meeting. The supplied drawing omits the location of the power drop and the venue’s required clearances.

## Event Planning handoff

| Option | Guest path | Operational trade-off |
| --- | --- | --- |
| Guided loop | Host at entrance → screen → image pickup → exit along the same frontage | The engineer can explain each result. A group waiting for a full explanation may obstruct the entrance. |
| Open front | Greeter offers an image sample from the front counter. Visitors who want a demonstration move to the rear screen. | Visitors can choose a quick pickup. Rear-screen access and cable routing need to be checked against the venue drawing. |

Carry the open-front option forward for review. It lets one host serve quick pickups while the engineer handles detailed questions. Equipment to place: screen, playback device, counter and a supply point for takeaway images. Ask the venue lead for the power-drop position, clear passage and queue boundary before fixing any positions or releasing artwork.

## Event Operations handoff

| Cue | Reception action | Handoff |
| --- | --- | --- |
| Visitor arrives | “Would you like to see the recorded inspection or take a sample image?” | Point to the takeaway counter or introduce the engineer. |
| Engineer is occupied | Offer a sample image and ask whether the visitor wants to return. | If the queue would extend into the aisle, pause admissions to the screen. |
| Screen playback stops | Use the printed annotated image for the explanation. | The engineer owns the restart and signals when demonstrations can resume. |

The hosting team still needs to confirm the permitted queue boundary, clear passage and power routing. The floor lead records the venue’s answer before approving the setup.

## Reproduce the matching IProM context

Run `node bin/playbook.mjs booth-layout trade-show industrial shanghai en` from the repository root. The guide supplies context for those choices and prints the address of the corresponding IProM preview. The worked handoff above is an editorial example based on the brief.
