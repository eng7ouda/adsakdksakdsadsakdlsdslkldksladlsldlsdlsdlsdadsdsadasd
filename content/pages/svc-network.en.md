title: Network, Baseband, EFS and Original IMEI Repair | Fixxxo
desc: No signal after flashing? Test the SIM and the board first, read the baseband, restore the phone’s own EFS or NVRAM backup and its original IMEI, legally.
h1: Network, baseband, EFS, certificate and original IMEI repair
intro: Look at two things first: the baseband version in the phone’s settings and the IMEI with *#06#. They tell you whether the radio is running, and whether the phone still knows who it is. Only then choose a repair.

## Read the signs
| Baseband | IMEI | Look at |
| Shown | Right | SIM, network settings, carrier, antenna |
| Shown | Empty or zero | Network files: EFS or NVRAM |
| Unknown | Empty | Modem firmware, or the radio part of the board |
| Shown | Right, but “not registered” | The carrier may have blocked the phone |

## Before you connect a box
1. Try the customer’s SIM in another phone and another SIM in his.
2. Turn airplane mode on and off, then reset the network settings.
3. Ask when it began. After a fall or water, think of the board. After a flash, think of files.
4. Ask the carrier whether the number of the phone is blocked. No software repair changes that, and none should.

## Baseband unknown
Flash the modem part from the exact build on the phone. If the version stays empty, flash the complete official firmware once. If it is still empty, the radio part does not answer, and that is a job for the bench.

## EFS and NVRAM
Here the phone keeps its own number and the calibration of its radio. They were written in the factory and exist only for this one phone.

- **Save them from every phone before you flash**, even if nothing is wrong. It takes a minute and is the cheapest insurance you have.
- Restore only the backup of this same phone. Files from another phone give it another phone’s identity and bad calibration.
- On Samsung it is called EFS, on MediaTek NVRAM and NVDATA, and on Qualcomm phones QCN or the modemst partitions.

## Put the original IMEI back
If there is no backup, some repair tools can write the number again. It must be **the number this phone left the factory with**. Find it in three places: the box, the invoice and the SIM tray or back cover. They have to agree.

Writing any other number is a crime in many countries. It also leads the police to your shop, because the number stays in your tool and on the network. If the customer cannot show where the original number comes from, do not do the job.

## Certificate repair
Some phones sign their network data. If this certificate does not fit, the phone shows the right IMEI and still gets no service. The clean way is again the phone’s own backup. Without it, the maker’s service centre can make a new one. Files sold on the internet belong to somebody else’s phone.

## With the box or the phone somewhere else
Network jobs often need a certain box, and few shops have every one. With [Fixxxo Share](gsm-box-sharing) you take it from a colleague for 30 minutes, read and save the network files first, and give it back. Or you pull the customer’s phone to your PC and use your own. In both cases do a reading job before a writing one.

> Save first, write afterwards. A lost network backup cannot be downloaded anywhere.

? The network was lost after a full format. What now?
Look for a backup of this phone, in the tool’s folder too, as some tools save one without telling you. Otherwise restore the original number with proof.
? Can a blocked phone be unblocked by changing its IMEI?
We do not help with that. The block is there for a reason, and the carrier or the court decides about it.
