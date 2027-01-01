title: Why Is My Shared USB Device Slow? Find the Cause | Fixxxo
desc: A shared box can be slow because of delay or because of upload speed, and the two need different fixes. Measure both in five minutes and plan large files.
h1: Why is my shared USB device running slowly?
intro: There are two kinds of slow. Delay makes every small question wait, and low upload speed makes large files crawl. Find out which one you have, because buying a faster line only helps the second.

## Delay or upload speed?
| What you see | Cause |
| The tool opens slowly and every button takes a second | Delay |
| Reading the card takes a minute instead of two seconds | Delay |
| Everything is quick until a large file starts | Upload speed |
| Good in the morning, bad in the evening | A busy line |

## Why delay matters so much
Over a cable a USB device answers in less than a thousandth of a second. Over the internet an answer may need 60 thousandths. A tool that asks 500 small questions, one after the other, then waits 30 seconds, and hardly any data has moved. A line that is ten times faster changes nothing here. A shorter way does.

Shorten the way: use a cable and not Wi-Fi, avoid a VPN inside the VPN, and do not share from a connection that is itself behind a phone in another room.

## Which upload counts?
Data leaves somebody’s line, and that line’s **upload** is the limit. Internet companies advertise the download.

- You **write** a ROM to a customer’s phone: your upload counts.
- You **read** a backup from his phone: his upload counts.
- He uses your box: small data in both directions, so delay counts.

## Do the sum before you start
Divide the file size in megabytes by the upload speed in megabits, and multiply by eight. You get the seconds.

- 4,000 MB at 20 Mbps: 4,000 ÷ 20 × 8 = 1,600 seconds, about 27 minutes
- The same file at 5 Mbps: about 107 minutes

In practice it takes longer, because USB over a distance never uses the whole line. If the sum says more than half an hour, put the file and the tool on the customer’s PC and work there through [remote desktop](usb-or-desktop).

## Measure in five minutes
1. Run a speed test on both PCs and write down the upload.
2. In a Command Prompt run `ping 8.8.8.8` and read the average time. Do it on both sides.
3. Ask what else uses the line: cameras that upload, cloud backups, somebody’s video call.
4. Repeat the job with a small file. If small is fine and large is slow, it is the upload.

## Small things that help
- Pause cloud programs on the side that sends.
- Plug the box into a socket of the PC, not into a full hub.
- If the box works through a serial chip from FTDI, its driver has a Latency Timer in the advanced port settings. A lower value can speed up tools with many short answers. Write down the old value first.
- Share the box from the shop with the better line, not from the one where it happens to lie.

? Is USB 3 faster for sharing?
Not noticeably. Even USB 2 is faster than most internet lines, so the line is the limit.
? Does the program limit the speed?
Fixxxo Share sets no limit. The data is encrypted and goes through the server of your address, so that way is part of the delay.
