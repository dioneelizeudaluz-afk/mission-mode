# Mission Mode

Build the foundation of a premium mobile-first web game called MISSION MODE.



PRODUCT VISION 



MISSION MODE transforms everyday tasks for children into exciting game missions.



Parents create missions for their children, set time limits, assign XP rewards, approve completed missions, and create long-term rewards such as bicycles, toys, games, or special outings.



The parent is the account owner. Children are the players.



Target audience: Parents with children ages 4–10, primarily in the United States, but the product must support international users.



Tagline: “Turn daily battles into missions.”



1. DESIGN DIRECTION 



Create a premium, immersive space adventure game experience.



Visual style:



Dark space universe Midnight navy backgrounds Electric purple accents Orange mission highlights Gold XP and rewards Mint green success states Beautiful 3D cartoon astronauts, planets, spaceships and treasure Premium mobile game UI Smooth transitions and animations Glowing effects used carefully Rounded cards and modern layouts Strong visual hierarchy High-quality illustrations instead of emoji placeholders 



Color palette:



Midnight Navy: #17182F Deep Space: #201A3A Electric Purple: #7047FF Mission Orange: #FF9E35 XP Gold: #FFD84D Success Mint: #39D98A 



The interface must look like a real polished game, not a school dashboard, chore chart, or generic SaaS template.



Avoid excessive gradients, clutter, tiny text, boring tables in the children's interface, and unnecessary decorative elements.



2. RESPONSIVE DESIGN 



Build mobile-first.



The application must work beautifully on:



Android smartphones iPhones Tablets Desktop browsers 



Use large touch-friendly buttons, readable text, comfortable spacing and smooth responsive layouts.



The experience should feel like a mobile game even when opened in a browser.



3. MULTILINGUAL SYSTEM 



Create a language selector from the beginning.



Initial languages:



English (United States) — default Portuguese (Brazil) Spanish French 



All interface text must be prepared for localization.



Create a proper translation structure instead of hardcoding English text everywhere.



Language selection must change the interface immediately.



Persist the selected language locally for the prototype.



Translate:



Navigation Buttons Dashboard Mission cards XP Levels Timer Rewards Parent settings Success messages Retry messages 



The AI mission creation feature must later generate mission titles and descriptions in the language selected by the parent.



Use English as the default language.



4. APPLICATION STRUCTURE 



Create the following pages and navigation:



A. Welcome / Landing Page 



Create a premium landing page introducing MISSION MODE.



Hero section:



Large MISSION MODE logo 3D cartoon astronaut character Space background Headline: “Turn daily battles into missions.” Subheadline explaining how parents turn everyday tasks into fun missions for children. CTA: “Start Your Journey” Secondary CTA: “Explore the Game” 



Add sections:



How It Works Create Missions Earn XP Build Your Journey Unlock Real Rewards Language Support 



Include a beautiful footer.



B. Parent Setup 



Create an onboarding experience for parents.



Include:



Parent account introduction Child profile creation Child name or nickname Child age Avatar selection Journey duration Daily mission goals Reward setup 



Keep onboarding simple and visually attractive.



C. Parent Dashboard 



Create a clean premium dashboard for parents.



Include:



Welcome message Child profile Current journey XP earned Current level Today's missions Completed missions Missions awaiting approval Journey progress Reward progress Create Mission button Manage Mission Library button 



The parent interface must feel organized, practical and trustworthy.



D. Child Dashboard 



This is the most important game screen.



Create an immersive children's game dashboard with:



3D cartoon astronaut avatar Child's nickname Current level XP XP progress bar Current journey Daily mission cards Active mission Special reward card Mission completion achievements 



Include bottom navigation:



Home Missions Journey Rewards Profile 



Use playful visual elements, space exploration, planets, badges and treasure.



E. Mission Library 



Create a mission management screen where parents can manage up to 60 custom missions.



Mission cards should display:



Mission title Description Estimated duration XP reward Difficulty 



Include:



Create mission Edit mission Delete mission Duplicate mission Assign mission Search missions Filter by difficulty 



Use sample missions for the prototype.



F. Create Mission Screen 



Create an attractive mission creation experience.



Parent input: “What do you want your child to accomplish?”



Example: “Clean the bedroom, put toys away and organize clothes.”



Show an AI-style mission preview with:



Suggested mission title Child-friendly description Estimated time XP Difficulty Edit controls Approve Mission button 



For now, use a frontend demonstration of the AI suggestion process with realistic sample outputs.



Do not pretend an actual AI API is connected.



G. Active Mission Screen 



Create a beautiful mobile game timer screen.



Include:



Mission title Mission instructions Large circular countdown timer Animated progress ring XP reward Pause control “I'M DONE!” button 



Use a visually immersive space game experience.



The timer must work in the frontend prototype.



H. Mission Completion Screen 



After the child presses “I'M DONE!”, show:



Mission completed animation XP pending Parent approval status Friendly astronaut character Message: “Great job, Explorer! Your mission is waiting for approval.” I. Parent Mission Review 



Create a parent screen showing missions awaiting approval.



Actions:



Approve Mission Try Again Add More Time 



When approved, the prototype should update XP and progress.



When rejected, show a friendly retry message and allow another attempt.



J. Journey Screen 



Create an adventure map showing the child's progress through a space journey.



Include:



Planet checkpoints XP milestones Locked and unlocked areas Current position Completed missions Next milestone 



Make this feel like a game map rather than a progress spreadsheet.



K. Rewards Screen 



Create a customizable reward system.



Show:



Reward image Reward name XP goal Progress bar Journey duration Unlock celebration 



Example: “My New Bicycle” 1,200 / 2,000 XP



Use beautiful treasure chest, planet and reward illustrations.



L. Profile and Settings 



Include:



Avatar Nickname Current level XP Achievements Language selector Sound settings Parent access 5. GAME DESIGN 



The game must use positive motivation.



XP is earned after a parent approves a completed mission.



Do not automatically remove earned XP.



Mission failure should never shame the child.



Use friendly messages encouraging another attempt.



The parent must always control mission rules, XP values, reward goals and task approval.



6. SAMPLE GAME DATA 



Use sample child profile:



Name: Alex Age: 7 Level: 4 XP: 640



Sample missions:



Toy Rescue — Put toys away — 5 minutes — 20 XP Bed Reset — Make the bed — 5 minutes — 15 XP Clean Hero — Brush teeth — 3 minutes — 10 XP Study Quest — Complete homework — 20 minutes — 40 XP Reading Adventure — Read a book — 15 minutes — 30 XP 



Special reward: My New Bicycle



Reward target: 2,000 XP



Journey: 30 days



7. INTERACTION REQUIREMENTS 



This must be an interactive frontend prototype, not just static screens.



Make functional:



Navigation between screens Language switching Avatar selection Mission cards Mission creation preview Mission assignment Countdown timer Timer pause and resume Mission completion Parent approval XP updates Level progress Reward progress Retry mission Parent and child interface switching 



Use sample data and frontend state for now.



Do not create buttons that appear functional but do nothing.



8. TECHNICAL FOUNDATION 



Use a clean, reusable component architecture.



Prepare the project for future integration with:



Supabase authentication Supabase database Secure parent-child permissions AI mission generation Persistent timer state PWA installation Multiple child profiles 



Do not connect external APIs yet.



Do not expose API keys.



Do not implement fake backend functionality or pretend sample data is permanently saved.



9. BUILD STRATEGY 



First create a polished, cohesive foundation with the essential screens and working frontend interactions.



Prioritize:



Visual quality Child dashboard Parent dashboard Mission experience Language system Navigation Mobile responsiveness 



Avoid building unnecessary features that make the application complicated.



Make the experience look like a premium, exciting game that a child would genuinely want to open every day and a parent would find easy to manage.



The final result should feel like a real product called MISSION MODE, not a template.



Build the foundation now and make the main user flows playable in preview.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mission-mode.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9b597f70-9f4b-4ec0-acbb-06b3cddda0ff).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
