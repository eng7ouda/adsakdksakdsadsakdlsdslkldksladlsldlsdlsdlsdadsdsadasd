title: USB Port Sharing vs Remote Desktop for Mobile Repair
desc: Remote desktop shows you the customer’s PC. USB port sharing brings the phone to yours. When to use each, what the customer sees and what can go wrong.
h1: USB port sharing or remote desktop for mobile repair?
intro: Use USB port sharing when the tools are on your PC and only the phone is far away. Use remote desktop when the problem is on the customer’s computer. Many technicians need both, for different jobs.

## The difference in one job
Say that a customer’s phone needs its firmware written again.

With **remote desktop**, you connect to the customer’s PC and move their mouse. The tool, its login, the firmware file and the phone driver must all be on that PC. A file of several gigabytes has to be downloaded there first.

With **USB port sharing**, the phone appears on your own PC. The tool, your login and the file are already there. The data is written to the phone through the internet, so the job depends on both connections until it ends.

| | USB port sharing | Remote desktop |
| Where the tools run | On your PC | On the customer’s PC |
| What the customer sees | Their phone, and the name of the program | Everything you do on their screen |
| What you see | The phone | Their whole desktop |
| If the internet drops while writing | The writing stops | The tool there goes on, and you cannot see it |
| Large firmware files | On your PC already | Must be on their PC |
| Fixing drivers on their PC | - | + |

## The connection decides
Look at the row about a dropped connection again. This is the strongest argument for remote desktop: the cable between phone and tool is short, so a long write does not depend on the internet. If the customer’s connection is weak, put the file and the tool on their PC and watch from a distance.

If the connection is steady, sharing the port is less work. You do not install your tools on a stranger’s computer or sign in to your accounts there.

## What about privacy?
Each way shows a different part. With remote desktop you can see the customer’s files and messages on their PC. With port sharing you see the phone, and through it whatever your tool can read. In both cases say what you will do, ask before anything that erases data, and tell the customer afterwards what has changed.

The customer does not see your tools through Fixxxo Share, because it carries no picture. That protects your workspace. It is also a reason to explain your work in words.

!plug The customer’s screen while the phone is shared

## A simple rule
1. Is the fault on the customer’s computer? Use remote desktop.
2. Is it on the phone, with a steady connection? Share the port.
3. Is it on the phone, with a weak connection and a long write? Work on their PC, or ask for the phone.

Fixxxo Share does the second. See [how a remote repair runs](remote-mobile-repair), or compare it with [USB Redirector Technician Edition](usb-redirector-technician).

? Can I use both at the same time?
Yes. A short remote desktop session helps the customer install the Client, and then you share the port.
? Can remote desktop programs share a USB device too?
Some can pass certain devices on. Check whether yours passes a phone that changes its mode, because it then leaves and returns as a new device.
