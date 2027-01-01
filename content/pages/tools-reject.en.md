title: Why Some GSM Tools Reject USB Sharing | Fixxxo Share
desc: Some box software closes when its dongle arrives over the internet. The reasons makers give, how to tell a refusal from a fault, and what you can do fairly.
h1: Why do some GSM tools reject USB sharing?
intro: Because their makers decided so, or because the tool cannot stand the delay. The first is a rule you have to respect. The second you can often improve. This article helps you tell them apart.

## Refusal or fault?
| Sign | Refusal by the maker | Ordinary fault |
| The message | Talks about remote, shared or virtual connections | Says not found, timeout or card error |
| When it appears | Each time, within seconds | Sometimes, or after a while |
| With a cable on the same PC | Works every time | Often fails as well |
| On a better connection | No change | Works better |

Three or four marks in the first column, and you can stop looking for a broken driver.

## Why a maker refuses
- **Licenses.** One dongle is sold for one shop. Ten shops on one dongle are nine lost sales.
- **Abuse.** Stolen or rented dongles are harder to follow when they can appear anywhere.
- **Support.** When a write fails over a bad connection, the customer blames the tool.

You may not like these reasons, but they are the maker’s to decide. His terms usually say so in a line about remote use.

## How a tool notices
It can look at the list of USB hubs and see one that does not belong to a real socket. It can look for sharing programs that are running or installed. Or it can measure how long the dongle takes to answer.

That last one also explains false alarms. A tool that is only impatient looks as if it refused, while a faster line would be enough.

## What you can do
1. **Close other sharing programs on both PCs.** Some tools object to a program that is merely installed, even if you are not using it.
2. **Update the tool.** Makers change these checks in both directions.
3. **Try at a quiet hour** or on another connection, to rule out the delay.
4. **Ask the maker for a remote license.** Some sell a network version or an online account without a dongle.
5. **Turn the direction around.** Leave the dongle in your PC, where it works, and [pull the customer’s phone](customer-port) instead. The tool then sees a real dongle on a real socket.

The fifth point solves more cases than all the others, for it asks nothing of the tool. Whether the tool accepts a shared phone is a separate question, so test that too.

## What we do not do
Fixxxo Share does not hide the sharing from a tool and has no setting for it. We also advise against programs that ask you to turn off Secure Boot for that purpose. It weakens the protection of a PC that holds your licenses and your customers’ data, and the maker can block the dongle when he notices.

> If a dongle refuses, use it on the PC it is plugged into. That is the answer, even when it is not the one you hoped for.

? Is there a list of tools that accept sharing?
We do not publish one, because we would have to test each version. A test with your own second PC takes a few minutes.
? It worked last month. Can that change?
Yes, with any update of the tool. Keep the installer of the version that works for you, as far as the maker allows it.
