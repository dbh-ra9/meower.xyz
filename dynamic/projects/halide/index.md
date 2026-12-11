## How I built my own mirrorless camera
<p><b>IN PROGRESS</b></p>
Last edited: Nov 27, 2026

### Part 1: Phones

I got the idea in a forest. I took pictures of a place that I thought looked really cool, but my phone overprocessed, sharpened and stripped all of the life and warmth out of the picture I took.

I figured out that I didn't want my phone to control how my pictures look, so I went on eBay to look for an older DSLR or mirrorless camera.

There was a problem though, every camera costed a lot, was bulky, or didn't let you modify anything. So I decided to start working on my own mirrorless camera right there.

My goals were something that:
- gives me complete and total control over the image pipeline
- is small enough to fit in a sweater pocket
- has decent picture quality + zoom

But later, I would find that my constraints didn't work together very well.

### Part 2: Hunt & gather

I had a Raspberry Pi Zero 2 W kicking around from another project, so I put it to use. But what will a Raspberry Pi do by itself? Nothing! So, I started looking for cameras.

I found out that the best camera you can currently get for a Raspberry Pi is the IMX477 HQ camera. 

After researching, I found myself with the following parts:
- Raspberry Pi HQ Camera (IMX477)
- Raspberry Pi Zero 2 W (Already owned)
- 640x480 3.5in capacitive touch HDMI LCD
- 32GB MicroCenter SD card (Already owned)
- Inland rotary encoder
- Ancient Tokina CCTV lens that's older than me

And the following tools:
- Bambu A1 Mini
- Basic soldering station
- M2.5 standoffs and screws
- Basic electronics assembly kit w/ breadboard

And so the Raven Crack Engineering Division, run none other than by me, got to work with its best and brightest mind.

### Part 3: IT'S ALIVE!

I installed DietPi on the SD card to squeeze EVERY LAST DROP out of that 512MB RAM. The original software used Chromium for the UI view, which looking back, was stupid considering the specs I was working with.

I started working on a lightweight and modern UI for the interface, and it ran super well, given the hardware. I also got it running on battery via an Adafruit PowerBoost 1000c, which ended up being useless in Part 4.

![IT BOOTS!](dynamic/projects/halide/IMG_0260.JPG "IT BOOTS!")

Using my horrible soldering skills, I got a rotary encoder soldered to the GPIO pins. Since I suck at Python, I used Gemini to code a basic script that turns the rotary encoder's movements into left, right and down arrow key presses to control the camera's settings.

<video src="dynamic/projects/halide/re.mov" width="600" controls>
  Your browser does not support the video tag.
</video>

Once the camera module and lens arrived, I got those wired up almost immediately. After screwing with the lens distance and focus, I finally got a picture out of it for the first time!

![LASIK complete](dynamic/projects/halide/test_3280.jpg "LASIK complete")

Using the 3D printer I bought, I started prototyping a case to fit all the components. With no idea how big the screen was going to be, or any idea how big the components are, I just did what any sane person would do, and I printed a small box, then melted a square out of the middle with a soldering iron to test fit the camera assembly.

As you can imagine, it didn't work very well.

![Why?](dynamic/projects/halide/IMG_0301.JPG "Why?")

### Part 4: All for nothing?

The camera quality was mediocre (at best) because I was fighting the limits of an old CCTV lens, small sensor physics and light gathering, while having little to no knowledge of proper camera control techniques, and with absolutely zero color balance to save me from the horrors.

Too many cold joints and stray solder balls later, catastrophe struck. A solder ball bridged two things that weren't supposed to ever meet each other, instantly destroying the Pi and crushing my hopes and dreams of having a pocket camera.

But of course, I was already too deep in. Having wasted hundreds of dollars on tools and parts, I refused to back down. I went on eBay and bought a Raspberry Pi 4 with 1GB RAM to keep the project going.

### Part 5: Back On Track

Around a week later, the Raspberry Pi 4 arrived. The seller gave me the 4GB RAM variant instead of the 1GB variant, so I had 4x the RAM to work with. I took advantage of this in Part 6, because how could I not in the 2026 economy?

The display I ordered was originally meant for a full sized Raspberry Pi, so it fit together like a hand in a glove. No more cable spaghetti with the tiny Pi! This is where the camera finally started taking form.

![It fits together!](dynamic/projects/halide/IMG_0418.webp "It fits together!")

### Part 6: Conquering

The 3D printed box I made obviously didn't fit a full sized Pi and display, because it was printed before I had any idea what I was doing. So I made it bigger, and lo and behold, the Pi and screen fit in the box perfectly without the SD card!

I made the box a little bit wider, and it fit together just fine. So, I looked up the dimensions for the camera module, extruded 4 mounting holes, and the camera fit on using a couple bolts and screws. I didn't have the mounting screws for the Pi itself added yet, so I taped the entire assembly in, which held it together while I kept prototyping.

![Getting closer](dynamic/projects/halide/IMG_0619.jpg "Getting closer")

After the new case prototype fit together, everything else clicked from there. I had usable software, a lens that worked decently, and newfound knowledge of how to model properly in Onshape.

### Part 7: Jigsaw Falling Into Place

I added the mounting posts for the Raspberry Pi itself, moved the camera module inside of the body, and added a border around the edge of the screen to hide the internals. The camera body itself feels somewhat like a real camera now, because of the weight it has and the lens appearance, but it's just a lot smaller than a real camera would be.

### Part 8: Finishing touches

Of course, a small camera is pointless if it needs an external power source tethered at all times. So, I solved that by buying an Anker Nano power bank, which solves the power budget problem, portability issue, and flexibility issues all at once. I'm still working on figuring out how to mount it though.