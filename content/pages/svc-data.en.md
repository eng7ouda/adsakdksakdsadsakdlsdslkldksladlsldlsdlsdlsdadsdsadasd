title: Phone Data Recovery, Backup and eMMC / UFS Repair | Fixxxo
desc: Save data before you repair anything. What can be recovered from a modern phone, how to back up over USB, and how to recognise an eMMC or UFS chip that is dying.
h1: Data recovery, backup, and eMMC or UFS memory repair
intro: If the customer wants his data, copy first and repair afterwards. Every write makes recovery worse, and on modern phones deleted data is usually gone for good. A failing memory chip gives you one good chance, so use it for reading.

## What is realistic?
| Situation | Chance |
| Phone opens, screen is broken | Very good: cable, a screen for the time, or a mirror |
| Phone loops, data partition is whole | Good: repair the boot without erasing data |
| Files deleted by mistake, no backup | Small, and it falls with every minute of use |
| After a factory reset | Practically none, for the key was erased with it |
| PIN unknown | None without the owner’s PIN |
| Memory chip fails while reading | Some, if you read at once and slowly |

Say this to the customer before he pays. Then look where he has forgotten to look: Google Photos, the WhatsApp backup, an old memory card, the laptop.

## Backup over USB
1. He unlocks the phone and allows file transfer or USB debugging.
2. Copy pictures and documents first, then messages and contacts with the maker’s program.
3. Open five files from the copy. A backup that nobody opened is only a hope.
4. Put the copy on his own disk, and delete yours on the day you agreed.

Over a [shared USB port](customer-port) this works too, but reading uses the customer’s upload. 20 GB over a 10 Mbps upload take more than four hours. For large amounts let him copy to his own PC, and use the connection to guide him.

## Is the memory dying?
- The same flash fails at a different place each time.
- It writes without an error, and after the restart everything is as before.
- The phone becomes slow, then freezes, then starts again, for weeks.
- The tool reports a worn life time, or the chip answers as read only.

Many box programs can read the health of the chip. If life time is high and errors appear, stop flashing. Copy what you can and replace the chip.

## eMMC and UFS repair
Software can help when the chip is healthy and only its contents are wrong: a damaged partition table, a broken boot area. That is the work of [flashing and partition repair](svc-flash).

When the chip itself is worn, it has to be replaced on the board, and a new one needs its setup and the [network files](svc-network) of this phone. Read these from the old chip while it still answers. Without them the phone runs, and has no network.

## Share the box, not the phone
Boxes for eMMC and UFS are expensive, and one shop may use them twice a month. Two or three shops can share one: the phone stays on your bench, and the box comes [over the internet](gsm-box-sharing). Try it first with a read, because memory jobs move a lot of data. Where the phone is wired directly to the box, both have to be in the same place, and sharing does not help.

? Can encrypted data be read from a removed chip?
Not in a usable form. The key stays in the phone’s processor and depends on the PIN.
? How much should a customer pay for a failed recovery?
Agree on a small fee for the check before you start, and on a price only for success. It prevents most quarrels.
