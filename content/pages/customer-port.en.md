title: Access a Customer’s Mobile USB Port Remotely | Fixxxo
desc: Take the USB port of a customer’s phone to your own PC, step by step, without seeing his screen or showing yours. With a message to send him and common slips.
h1: How to access your customer’s mobile USB port remotely
intro: The customer plugs his phone into his Windows PC, opens a small program and types your address. The phone then appears on your PC and your tools see it there. Nobody has to share a screen.

## What you need before you call him
- Your [Technician program](#download) is open and shows **Online**. Copy the address.
- Your tool, its login and the file are ready on your PC.
- He has a PC with 64-bit Windows 10 or 11, a cable that carries data and about ten quiet minutes.
- He has agreed to the repair, and he knows whether his data can be lost.

## A message you can send
Most delays come from the customer not knowing what comes next. Send him this before you start, and change it as you like:

- Open the program I sent you and choose **Send a USB port**.
- Write your name, paste this address and press **Connect**. The mouse may stop for a few seconds the first time.
- Plug in the phone only when the screen says it is ready.
- After that, do not touch the cable and do not close the program until you read **Finished**.

!address The customer writes his name and your address, and that is all

## What you do meanwhile
1. His name and internet address appear in your list. Compare them with what he sent you, because a stranger could have typed the same name.
2. Choose **Manual** or **Automatic**. With Manual you connect each phone yourself. Automatic is for phones that show themselves for a few seconds only.
3. The phone appears with its name, and with a COM number if Windows gives it one.
4. Read its information first. If that works twice in a row, go on with the real job.
5. When you are done, press **End session**. He sees that he can unplug the phone.

!service While you work he sees only this

## Does he see what I do?
Not through Fixxxo Share. It carries no picture of your screen and none of his. Your tools, accounts and files stay with you. That also means that he cannot follow the work by watching, so tell him what you changed. The chat is good for this, for it stays readable afterwards.

## When the phone does not appear
| He says | Try this |
| “It was plugged in before” | Open the arrow **Devices already plugged in at the customer** in your list and connect it |
| “It is charging” but nothing arrives | Another cable. This one may only charge |
| “It asks me something on the phone” | He should allow USB debugging if you work with [ADB](adb) |
| “The program lost the connection” | Leave it open. It tries again by itself |

If all that does not help, [sort the problem out by its pattern](usb-disconnects).

? Can I work with several customers at the same time?
Yes. Each has a row of his own in your list, and their phones are kept apart.
? Can I do it from a phone, without a PC at the customer’s?
No. The phone has to be plugged into a Windows PC that sends its port.
