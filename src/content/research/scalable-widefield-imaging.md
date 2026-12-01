---
title: "Making widefield radio imaging scale"
summary: "A distributed measurement model adapts radio-image reconstruction to the memory available on a computing system."
area: astronomy
stage: earlier
image: "/images/cygnus-a.png"
imageAlt: "Orange radio-emission structures in a close-up image of Cygnus A"
imageCaption: "Cygnus A, shown as an illustration of radio imaging. Image from BASPLib; not a result from this paper."
publishedLabel: "October 2026"
year: 2026
authors: "Arwa Dabbech and Yves Wiaux"
venue: "The Astrophysical Journal Supplement, 286(2), 65"
order: 1
paperUrl: "https://doi.org/10.3847/1538-4365/ae9d4e"
codeUrl: "https://basp-group.github.io/BASPLib/"
sourceUrl: "https://researchportal.hw.ac.uk/en/publications/a-distributed-resource-adaptive-implementation-of-the-widefield-r/"
---

Radio telescopes generate large datasets, and reconstructing a wide view of the sky makes their measurement models especially demanding. This work distributes that computation while adapting it to available memory.

The approach combines w-stacking and w-projection, automatically choosing how to divide the measurements. It also supports data compression and further partitioning of the resulting operators. The paper studies computational efficiency with simulated MeerKAT observations and links to a MATLAB implementation in BASPLib.

The journal issue was published in October 2026; the article appeared online on 28 September 2026.
