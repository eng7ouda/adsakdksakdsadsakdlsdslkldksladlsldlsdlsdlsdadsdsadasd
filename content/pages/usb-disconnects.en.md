title: Remote USB Keeps Disconnecting? How to Fix It | Fixxxo
desc: Find out whether the cable, the PC, the internet or the phone itself ends your remote USB connection, by looking at what disappears first and when.
h1: How to fix remote USB disconnection
intro: Look at what disappears. If only the device goes and the session stays, the cause is the cable, the USB port or the phone. If the whole session drops, the cause is the internet or a PC that went to sleep.

## Read the pattern first
| What happens | Most likely cause |
| The phone leaves when the tool changes its mode | Normal. It should return by itself |
| The device leaves after a few minutes without use | Windows saving power |
| The device leaves when somebody touches the cable | Cable or socket |
| The device leaves as soon as a write starts | Weak port, hub without power, or a bad cable |
| Everything drops and returns after a few seconds | Internet |
| Everything drops at the same time every day | A scheduled update, sleep, or the router restarting |

## The device leaves, the session stays
1. **Change the cable.** Use a short one that is known to carry data. Many cheap cables only charge.
2. **Use a port on the back of the PC.** Front sockets hang on an extra cable inside the case. Leave out hubs without their own power.
3. **Turn off power saving for USB.** In Device Manager open the properties of each USB Root Hub, then Power Management, and remove the tick that lets Windows turn it off. Do the same with USB selective suspend in the advanced power options.
4. **Try the same job with the cable on your own PC.** If it fails there too, sharing is not the cause.

These steps belong to the PC where the device is plugged in. Changing your own USB settings does nothing for a phone at the customer’s.

## The whole session drops
Ask the customer to keep a ping running in a Command Prompt while you work:

`ping -t 8.8.8.8`

Lines that say **Request timed out** at the moment of the drop point to his internet. Run the same on your side, because the drop can come from either end.

Then work through the usual suspects: put the PC on a network cable, or close to the router on the 5 GHz band. Pause downloads and cloud backups, above all on the side that sends the large file. Set the PC so that it does not sleep while it is plugged in.

## What the program does by itself
Fixxxo Share keeps looking for a lost connection for five minutes and continues without a new approval. A phone that leaves during a mode change is followed for 90 seconds. So after a short drop, wait before you click. Pressing buttons in those seconds often makes things worse.

> A write that was cut off does not continue by itself. Do not unplug the phone straight away. Read what the tool says, and check whether the phone is still in the same mode before you start again.

## If you only have bad internet
Choose jobs that fit. Reading information and small resets survive a weak line. A full ROM does not belong on a connection that drops every ten minutes, whichever program you use. Put the file and the tool on the customer’s PC instead, or ask for the phone.

? Does a stronger USB cable help over the internet?
Only for the piece between the phone and the PC it is plugged into. That piece still has to be good.
? Is a mobile hotspot better than my router?
It is a good test. If the drops stop on the hotspot, read [why it works on a hotspot and not on the router](hotspot-router).
