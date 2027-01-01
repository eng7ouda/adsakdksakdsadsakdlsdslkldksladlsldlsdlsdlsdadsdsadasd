title: How to Build a 24/7 GSM Box Sharing Server | Fixxxo
desc: Set up a PC that shares GSM boxes day and night: the hardware, the Windows settings, starting by itself after a power cut, and a test before customers arrive.
h1: How to build a GSM box sharing server that runs 24/7
intro: You need one Windows PC that never sleeps, boxes plugged into powered USB ports, and a program that renews its own address. Most servers that fail at night fail because of Windows settings, not because of the boxes.

## Choose the PC
Sharing a box is light work, so an old office PC is enough if it runs 64-bit Windows 10 or 11. Spend the money on what keeps it alive:

- **A wired network cable.** Wi-Fi that drops for two seconds at 3 am ends a customer’s job.
- **A small UPS** for the PC and the router together. One without the other is no help.
- **A powered USB hub** if you have more boxes than ports. A hub without its own power starts to lose devices when several boxes work at once.

Leave each box in the same USB port. Some have no serial number, and a program can only tell them apart by the port they are in.

## Prepare Windows
1. **Updates.** In Windows Update, set active hours to the time most of your customers work. Restart the PC yourself once a week, so that Windows has no reason to pick the moment.
2. **Power cuts.** In the BIOS look for a setting such as Restore on AC Power Loss and turn it on. The PC then starts by itself when the electricity returns.
3. **USB power.** In the advanced power options turn off USB selective suspend, so that Windows does not put an idle box to sleep.
4. **Other programs.** Use the PC for sharing only. Every tool you install on it can bring a USB filter driver along.

## Start the sharing program by itself
[FIXXXO SHARE SERVER](#server) renews its address without you, connects again after an outage and keeps Windows awake. It does not start itself with Windows, so give that job to Task Scheduler:

1. Create a task that runs at log on and choose the program’s file.
2. Tick **Run with highest privileges**. The program needs administrator rights, and Windows ignores such programs in the Startup folder.
3. In the conditions, remove the tick that stops the task on battery power.

After a power cut somebody still has to sign in to Windows, unless you let that PC sign in by itself. Do that only if the PC is in a locked room.

!server SERVER with its gold address card: no counter, renewed by itself

## Test a full night before you sell it
- Restart the PC and check that the address comes back without a click.
- Pull the network cable for a minute and see whether a connected customer returns.
- Take a box from another place, late at night, and read a phone with it.
- Look at the history in the morning. It shows who had which box and when.

## What a server does not change
One box still serves one PC at a time, and each turn is still 30 minutes, as in the Technician edition. If two customers ask for the same box every evening, a second box solves that and a stronger server does not. The [price](#price) is {server} a year for SERVER and {tech} for Technician, so start with Technician if you only share during working hours.

? Can I use a laptop?
Yes. Its battery even replaces a small UPS. Set it to do nothing when the lid closes, and give it space for air.
? Can I use the PC from home?
Yes, with a remote desktop program. Some box software refuses to run inside a remote session, but that does not matter here, because the software runs at the customer.
