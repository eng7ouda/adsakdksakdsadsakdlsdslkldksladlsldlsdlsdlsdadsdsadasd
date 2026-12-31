title: Remote Mobile Repair Software Over USB | Fixxxo Share
desc: Work on a customer’s phone with your own tools. The phone stays plugged into the customer’s PC and appears on yours as a USB device, without screen sharing.
short: Remote mobile repair
h1: Remote mobile repair software that shares the USB port
intro: The customer plugs the phone into their own PC, and it appears on yours as a USB device. You work with the service tools you already have, on your own computer.

## Share the port, not the screen
With remote desktop you control the customer’s PC, so your tools and logins have to be opened there. With Fixxxo Share only the phone’s USB connection travels. Your tools stay on your PC, and the customer does not see them through Fixxxo Share.

!tech The customer’s phone on the technician’s PC, with its COM number

## How a job runs
1. **Agree on the work.** Tell the customer what you will do and whether data can be lost, and get their approval.
2. **They open the Client.** It is free. They choose Send a USB port, type your address and press Connect.
3. **You accept them.** This is needed once for each new customer.
4. **They plug in the phone.** Take it by hand, or let it connect by itself, and start your tool.

## When the phone changes mode
A phone leaves USB and returns as another device when it goes from ADB to Fastboot, Download or EDL. Fixxxo Share watches for that and connects it again, and shows the COM number when Windows gives it one.

## Talk to the customer while you work
From [version 7.0](#chat) the program has its own chat. Write, paste a screenshot, send a voice message, or ring the bell when nobody answers. And when a new customer waits for your approval, a bird sings until you respond.

!chat The chat is open and the work goes on in the same window

## What you need
- On your side: 64-bit Windows 10 (1903) or newer and a Technician or SERVER subscription, from {tech} a year
- At the customer: 64-bit Windows 10 (1809) or newer, a good cable and the free Client
- Your usual phone drivers and service tools
- A steady connection on both sides

## Before you flash
Losing the connection in the middle of a write can damage the phone’s software, exactly as pulling the cable would. Ask the customer to use a wired connection if they can, to turn off sleep on their PC and to leave the phone alone. Read information first, and write only when that has worked reliably. Some tools refuse USB sharing, so try yours on a test phone.

> Work only on phones whose owner has asked for the repair and knows what will change on them.

? Is this the same as AnyDesk or TeamViewer?
No. Those show and control a screen. Fixxxo Share carries a USB device and shows no screen.
? Can I work for several customers at once?
Yes. Each accepted customer has their own row, and their phones do not get mixed up.
? Does it work with an iPhone and a Mac?
There is a [Mac edition](#mac) that takes an iPhone from the customer’s Windows PC. Apple’s approval for it is still pending, so ask us before you pay.
