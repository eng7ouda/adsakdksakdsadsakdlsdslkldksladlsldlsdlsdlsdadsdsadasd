title: Flash Firmware, Boot Repair and Unbrick Guide | Fixxxo
desc: A phone in a boot loop or completely dead: how to tell which it is, choose the right file and mode, repair partitions in the right order, and do it remotely.
h1: Flashing, boot repair and unbricking a phone
intro: First find out how far the phone still starts. That tells you which mode to use and how little you have to write. Most phones called dead only have a damaged boot or system partition, and a full flash of the exact file brings them back.

## How far does it get?
| What the phone does | What is probably damaged | Where to begin |
| Android opens, then restarts | An app, an update or the user data | Safe mode, then a backup |
| Stops at the logo | System or data | Recovery, then the full file |
| Stops before the logo, Fastboot or Download still opens | Boot, or a verification error | The boot files of the same build |
| Black screen, PC sees 9008, BROM or Preloader | The first loader | The emergency mode of its chip |
| Black screen, PC sees nothing | Battery, button, board | The bench, not the software |

Let a phone charge for half an hour before you call it dead.

## Choose the file
- Read the model from the phone, from Fastboot or from the board. Do not trust the back cover.
- Use the same region and the same or a newer version than the one installed.
- Compare the checksum, if the source gives one. A broken download looks like a broken phone.
- Official first. A file from a forum may have been changed.

## Write as little as possible
1. **Update** through the maker’s own way if the phone still opens. Data usually stays.
2. **Boot repair:** only boot and what belongs to it, from exactly the installed build. Boot files from another build often make the loop worse.
3. **Full firmware without the data partition**, if your tool has this option.
4. **Full firmware with data erased.** Ask the owner again before this step.
5. **Partition table.** Only when the tool reports that partitions are missing or have the wrong size. Before that, save the [network partitions](svc-network), because a full format can take the IMEI with it.

Pressing “format all” at the start is the most expensive habit in this trade.

## Do it for a phone that is not in your shop
With Fixxxo Share the customer plugs the phone into his PC and it appears on yours, with the COM number your tool asks for. So the files, the box and its account stay with you. If you lack the box for this chip, take one from a colleague through the same program.

For long writes the connection must be steady. [Work out the time](usb-slow) before you start, and read how [mode changes](mode-changes) behave over a distance. For black phones see [EDL 9008](edl).

!service What the customer sees while you flash: do not touch the cable

> Losing the connection during the first loader or the partition table can leave the phone worse than before. Do these two only over a connection that you have tested.

? Does flashing remove a Google account or a screen lock?
Not reliably, and it should not be used for that. Read [what to do about FRP](svc-locks).
? The flash says OK and the phone still loops. Why?
Often the old user data does not fit the new system. A reset in recovery solves it, and it erases the data. Otherwise suspect the memory chip: see [data and memory](svc-data).
