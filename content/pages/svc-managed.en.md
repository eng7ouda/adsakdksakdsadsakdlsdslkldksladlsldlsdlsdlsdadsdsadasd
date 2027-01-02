title: Knox Guard, MDM, Demo Mode and SIM Lock Explained | Fixxxo
desc: A company, a carrier or a shop has locked this phone. How to see who it was, how they release it, and what papers to collect before you promise a customer anything.
h1: Knox Guard, MDM, demo mode and SIM lock: who can release what
intro: Each of these locks was set by somebody with a right to the phone: a lender, an employer, a shop or a carrier. Your first job is to find out who. Once that party releases the phone, the technical part takes minutes.

## Recognise the lock
| What the screen says | Lock | Who releases it |
| A company name, a payment, a phone number | Knox Guard (KG) or a lender’s lock | The lender, carrier or shop |
| “Managed by your organisation”, “Remote Management” | MDM | The company’s IT administrator |
| A film runs in a loop, apps return after deleting | Demo mode | The maker or the shop that showed it |
| “SIM network unlock PIN”, only one carrier works | SIM lock | The carrier |

## Knox Guard
Read the text on the lock screen. It names a company or gives a number, and that is the one to call. If the instalments are paid and the phone is still locked, choose **Support** and then **Refresh account status** on the lock screen with the phone connected to the internet. The company’s release then often arrives.

If the phone was bought used, the seller must settle it with the lender. Samsung does not release it over the lender’s head. Take down the IMEI and the seller’s invoice.

## MDM with permission
A company that sells old phones often forgets to release them. The administrator removes the phone from his system, for an iPhone also from Apple Business Manager. After a reset it starts as a normal phone.

Ask for a letter or an e-mail from a company address with the serial numbers. “My cousin worked there” is not a release.

## Demo phones
A demo phone is a real phone with special software, and sometimes with no radio part. Before you accept the job:

- Look up the full model number. Demo models often have one of their own.
- Check *#06#. Without an IMEI it will never make calls, whatever you flash.
- Ask for the paper that shows the shop sold it, and was allowed to.

If the maker offers normal firmware for exactly this number, it is an ordinary [flash](svc-flash).

## SIM unlock
Ask the carrier first. Many unlock a phone for nothing when the contract has ended, either with a code or through the network. You need the IMEI, the number of the contract and a little time. In the phone’s settings, look under **About** or **Network** whether it is already free. A wrong code more than a few times can close the input for good, so type it slowly and only if it comes from the carrier.

## Where the tool comes in
None of these locks is solved by a cable. But around them there is work: reading model, IMEI and state for the request, resetting after the release, flashing, setting up twenty former company phones. With [Fixxxo Share](#download) you do that for a customer in another town over his USB port, one phone after the other, and in the chat you have the letter and the pictures together.

> We describe no way around these locks. If nobody can release the phone, the honest answer is that it cannot be done.

? Does a factory reset remove MDM or Knox Guard?
No. The phone asks the server again and is enrolled again. That is how these systems are meant to work.
? Can I check a phone before buying it?
Reset it in front of the seller and go through the setup with internet until you see the home screen. All four locks show themselves on that way.
