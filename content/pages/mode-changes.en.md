title: How Phones Reconnect After a USB Mode Change | Fixxxo
desc: ADB, Fastboot, Download, BROM and EDL are different USB devices. What happens at each change, why remote sharing often loses the phone, and how to prevent it.
h1: How a phone reconnects over shared USB after a mode change
intro: When a phone changes its mode, it unplugs itself electronically and returns as another device. A sharing program has to notice the new device and connect it again. If it does not, your tool waits for a phone that is already there, on the wrong PC.

## One phone, many devices
Windows knows a USB device by two numbers, the maker and the product. They change with the mode:

| Mode | Example of the IDs | What Windows shows |
| Android with debugging | The phone maker’s own | ADB interface |
| Samsung Download | 04e8:685d | Samsung Mobile USB |
| MTK BROM | 0e8d:0003 | MediaTek USB Port, for seconds |
| MTK Preloader | 0e8d:2000 | Preloader port, for seconds |
| Qualcomm EDL | 05c6:9008 | QDLoader 9008 |

With a cable you hardly notice the change. Windows plays two sounds and finds the next driver. Remotely the same change runs through two PCs.

## What happens in those seconds
1. The phone leaves the customer’s PC, and so it also leaves yours.
2. It starts again and reports to the **customer’s** Windows with its new number.
3. The sharing program there has to decide whether this is the same phone or somebody’s USB stick.
4. It sends the new device to you, and your Windows looks for a driver.
5. Your tool sees it and goes on.

Programs that share one chosen device stop at step 3. They were told to share device A, and device B has appeared. You then have to ask the customer to click.

## How Fixxxo Share handles it
It follows a shared phone for 90 seconds after it leaves. It looks at the same USB port, or for one newly plugged device, because a phone can get another port number when it changes from USB 3 to USB 2. What was plugged in before is never taken for the phone, and a mouse, a keyboard or a camera is never offered.

## Help it along
- **Install all the drivers first.** Installing one during a BROM window of a few seconds is a race you lose. Connect a test phone once in each mode you use.
- **Use Automatic for short modes.** Your click takes longer than the phone waits.
- **Start the tool before the phone.** It should be waiting.
- **Plug the phone into the PC, not into a hub.** A hub makes each change take longer and can hide the phone.
- **Have one phone at a time at each customer’s.** Two phones that change at the same moment are hard to tell apart.

## Still lost after a change?
Ask the customer what the phone shows. If it is in the new mode and he heard the Windows sound, the phone is on his PC. Then it is enough to unplug it and plug it in again in the same mode. If there was no sound, the phone did not finish its start, and that has nothing to do with sharing.

? Why do some tools work remotely and then fail in the middle?
Often the tool changes the mode two or three times in one job. Each change is a new chance to lose the phone. Look at which step it was.
? Do the 90 seconds limit how long a job takes?
No. They only count while the phone is away. As long as it is connected there is no such limit.
