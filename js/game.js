/* الملمسات (أرض، حجر، خشب...) بتتحمّل بعد الجندي والحركات: لحتى تجهز شاشة البداية أسرع عالنت الضعيف. لحد ما توصل بتبين الأرض المرسومة */
var CORE_Q=[];function afterCore(f){if(CORE_Q)CORE_Q.push(f);else f()}function coreReady(){const q=CORE_Q;CORE_Q=null;if(q)q.forEach(f=>{try{f()}catch(e){console.warn(e)}})}setTimeout(coreReady,9000);
/* ===== كل الرموز (الإيموجي) بتنقلب لرسومات SVG متناسقة، وين ما طلعت بالواجهة ===== */
/* ===== الترجمة للإنكليزي: كل نص عربي بيطلع عالشاشة بينبدّل بمقابله (أطول جملة أول)، بلا ما نغيّر كود اللعبة ===== */
const I18N_EN={"🚚 قدرة جديدة: شاحنة عسكرية!\n🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون\n💥 ادعس الأعداء، والشاحنة بتحميك من نص الطلقات\n💣 انتبه: الألغام بتضرب الشاحنة\n🚪 اضرب باب القاعدة بسرعة لتكسره وتقتحم":"🚙 New ability: a military vehicle!\n🕹️ ⬆️ gas · ⬇️ brake & reverse · ⬅️➡️ steer\n💥 Run enemies over — it blocks half the bullets\n💣 Careful: mines hurt it\n🚪 Ram the base gate at speed to smash it open","🏢 عمارة مهجورة من 12 طابق\n🪜 نظّف كل طابق لتنفتح الدرج\n☠️ الزعيم والجوهرة عالسطح\n💾 نقاط حفظ بالطابق 5 و 9":"🏢 An abandoned 12-floor building\n🪜 Clear each floor to unlock the stairs\n☠️ The boss and the gem are on the roof\n💾 Checkpoints on floors 5 and 9","موديلات ثلاثية الأبعاد (CC BY 4.0): شاحنة URAL-4320 · zhe_kan — طيارة C-17 · Muhamad Mirza Arrafi — هليكوبتر AH-1W · Arion Digital — طيارة F-14 · Muhamad Mirza Arrafi — هليكوبتر سودا · DevPoly3D — دبابة T-72 · Muhamad Mirza Arrafi — زورق · wallstreetgoat — زوارق RIB · PVE-visp — بارجة · -X-ScornGames — PBY · manilov.ap — روبوت X Bot · Mixamo — صحن طاير · sebslom — ملكة الفضائيين · ricocilliers — برج فضائي · Grarde — سطح القمر · RenderX — صور الكواكب · Solar System Scope — قطار DRB 01.10 · Götz von Berlichingen — حصان · MAXDESIGN-3D":"3D models (CC BY 4.0): URAL-4320 truck · zhe_kan — C-17 aircraft · Muhamad Mirza Arrafi — AH-1W helicopter · Arion Digital — F-14 jet · Muhamad Mirza Arrafi — black helicopter · DevPoly3D — T-72 tank · Muhamad Mirza Arrafi — speedboat · wallstreetgoat — RIB boats · PVE-visp — battleship · -X-ScornGames — PBY · manilov.ap — X Bot robot · Mixamo — flying saucer · sebslom — Alien Queen · ricocilliers — sci-fi tower · Grarde — moon surface · RenderX — planet images · Solar System Scope — DRB 01.10 train · Götz von Berlichingen — horse · MAXDESIGN-3D","الجوهرة مدفونة تحت التراب.\nكاشف المعادن شغّال: كل ما صفّر أسرع كنت أقرب.\nاحفر بالمعول ⛏️":"The gem is buried in the dirt.\nThe metal detector beeps faster as you get closer.\nDig with the pickaxe ⛏️","الجوهرة تحت أنقاض القاعدة.\nالنظارة 🕶️ بتبيّن آثار أقدام متوهجة.\nأزل الركام 🧤":"The gem is under the base's rubble.\nThe goggles 🕶️ reveal glowing footprints.\nClear the rubble 🧤","🏕️ موقع عدو برّا القلعة فيه مخزن ذخيرة\n🗼 برج رشاش فوق السور\n🔫 بتبدأ بالرشاش":"🏕️ An enemy camp outside the fort with an ammo depot\n🗼 A machine-gun tower on the wall\n🔫 You start with the SMG","🏜️ مستعمرة بالصحرا\n🛰️ قباب ووحدات سكن وبرج اتصالات\n🏕️ أربع مواقع و☠️ زعيم":"🏜️ A desert colony\n🛰️ Domes, habitat units and a radio tower\n🏕️ Four camps and a ☠️ boss","🐱 بلّشت مراحل الحيوانات!\n🌲 رجعة عالغابة بس أصعب\n🏕️ أربع مواقع و☠️ زعيم":"🐱 The animal levels begin!\n🌲 Back to the forest, but harder\n🏕️ Four camps and a ☠️ boss","\n\n🔒 لسا ما كملت الشروط.\nرح تعيد هالمرحلة بنفس المقاتل لحتى تكمّلها.":"\n\n🔒 Objective not completed yet.\nYou'll replay this level with the same fighter until you do.",".\nالنظارة 🕶️ بتكشف علامتها، والقنبلة 💣 بتفجرها.\nابتعد قبل الانفجار!":".\nThe goggles 🕶️ reveal its mark, and the bomb 💣 blows it open.\nStand back before it explodes!","🏙️ حرب شوارع بالمدينة\n🏚️ بنايات مهدّمة وسيارات محروقة\n☠️ زعيم مدرّع":"🏙️ Street fighting in the city\n🏚️ Ruined buildings and burnt-out cars\n☠️ An armored boss","🏕️ موقعين برّا القلعة\n💣 ألغام مدفونة بالأرض (انتبه للضو الأحمر)":"🏕️ Two camps outside the fort\n💣 Buried mines (watch for the red light)","⛰️ بين الجبال التلجية\n🪨 صخور كبيرة تتخبى وراها\n🏕️ تلت مواقع":"⛰️ Among the snowy mountains\n🪨 Big rocks to hide behind\n🏕️ Three camps",".\nعلامتها السرية بتبين بالنظارة 🕶️ بس.\nاقطع الشجرة بالفأس 🪓":".\nIts secret mark only shows with the goggles 🕶️.\nCut the tree down with the axe 🪓","🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · ادعس الأعداء 💥":"🕹️ ⬆️ gas · ⬇️ brake & reverse · ⬅️➡️ steer · run enemies over 💥","🏖️ قلعة على شط البحر\n🌴 نخل وكثبان رمل\n🏕️ موقعين و🗼 برجين":"🏖️ A fort on the seashore\n🌴 Palms and sand dunes\n🏕️ Two camps and 🗼 two towers","🏕️ تلت مواقع\n🗼 برجين رشاش\n💣 ألغام أكتر\n🚀 بتبدأ بالقاذف":"🏕️ Three camps\n🗼 Two gun towers\n💣 More mines\n🚀 You start with the launcher","🦁 المرحلة الملكية بالصحرا\n💣 أكتر ألغام\n☠️ الزعيم الأخير":"🦁 The royal level in the desert\n💣 The most mines\n☠️ The final boss"," وما بيبين إلا بالنظارة 🕶️\nبعدها افتح الصندوق بالمفتاح 🔑":" and only shows with the goggles 🕶️\nThen open the chest with the key 🔑","🐺 الذئب بيصطاد بالمدينة\n🗼 أبراج بكل زاوية\n☠️ زعيم مدرّع":"🐺 The wolf hunts in the city\n🗼 Towers on every corner\n☠️ An armored boss","🏕️ أربع مواقع\n🗼 رشاش عكل برج\n☠️ زعيم مدرّع جوا القلعة":"🏕️ Four camps\n🗼 A gun on every tower\n☠️ An armored boss inside the fort","🏢 العمارة المهجورة: نظّف كل طابق وروح عالدرج لحتى السطح":"🏢 The abandoned building: clear each floor and take the stairs to the roof"," انفتحت · كمّل قتال واكسب، وادخل الحفرة وقت ما بدك 🕳️":" unlocked · keep fighting for loot, and jump in the hole whenever you like 🕳️","💾 انحفظت اللعبة. لما ترجع بتكمّل من بداية المرحلة ":"💾 Game saved. Next time you continue from the start of level ","🧱 العدو ورا ساتر، طلقاتك عم تعلق فيه · غيّر مكانك":"🧱 The enemy is behind cover and your shots are hitting it · change position","سقط المقاتل. قوّي حالك من المتجر وجرّب مرة تانية.":"Your fighter fell. Power up in the shop and try again.","🐻 الدب نازل عالجبال\n💣 ألغام أكتر\n☠️ زعيم مدرّع":"🐻 The bear comes down the mountains\n💣 More mines\n☠️ An armored boss","اشتري ترقيات بالمصاري، وملابس وإكسسوارات بالذهب":"Buy upgrades with cash, and clothes and accessories with gold","🎯 ادخل من الباب وأطلق النار على القاعدة لتدمرها":"🎯 Go through the gate and shoot the base to destroy it","🎯 قنّاص! لما تشوف الليزر الأحمر اختبئ ورا ساتر":"🎯 Sniper! When you see the red laser, get behind cover","⇄ بدّل السلاح (أو Q) · 🔭 سكوب القنّاصة (أو E)":"⇄ Switch weapon (or Q) · 🔭 Sniper scope (or E)","👆 اسحب عالشاشة لتصوّب · اضغط مرتين لتكبّر":"👆 Drag on the screen to aim · double-tap to zoom","اقتل 3 قنّاصين بالقنّاصة من أبعد من 25 متر":"Kill 3 snipers with a sniper rifle from over 25 m","🏰 فجّر الباب، ألهِ الحراس، أو تسلّق السور":"🏰 Blow the gate, distract the guards, or climb the wall","👆 اسحب لتدوّر الكاميرا، وبإصبعين للتقريب":"👆 Drag to turn the camera, pinch to zoom","🏰 اخترق السور: فجّر الباب أو ألهِ الحراس":"🏰 Breach the wall: blow the gate or distract the guards","🔫 زر النار (أو Space)، والتصويب تلقائي":"🔫 Fire button (or Space) — aiming is automatic","اقتل الزعيم بدون ما تنزل صحتك تحت النص":"Kill the boss without dropping below half health","اقتل 5 أعداء بالقنّاصة قبل ما يكتشفوك":"Kill 5 enemies with the sniper before they spot you","🕳️ ارمِ حالك بالحفرة للمرحلة التالية":"🕳️ Jump into the hole for the next level","محروسة بالأبراج والألغام والقنّاصين.":"guarded by towers, mines and snipers.","💎 الزعيم سقط! جيب الجوهرة عالهليبورت":"💎 The boss is down! Grab the gem on the helipad","💥 ما فتحت المظلة! وقعت وخسرت نص صحتك":"💥 You didn't open the parachute! You crashed and lost half your health","☠️ السطح · اقضِ على الزعيم والحراس: ":"☠️ Roof · kill the boss and guards: ","اقتل الزعيم وخلّص بأقل من 5 دقايق 👑":"Kill the boss and finish in under 5 minutes 👑","الطيارة رح تنزّلك وحيد ورا خطوطهن.":"The plane will drop you alone behind their lines."," مفتوحة: ادخل الحفرة 🕳️ وقت ما بدك":" is open: enter the hole 🕳️ whenever you like"," انبطاح: زحف بطيء وأصعب كتير تنصاب":" Prone: slow crawl, much harder to hit","الجوهرة محبوسة بقلب صخرة بالمنطقة ":"The gem is locked inside a rock in the area ","👕 الخزانة (بالذهب ":"👕 Wardrobe (gold ","🏙️ السطح! اقضِ على الزعيم والحراس":"🏙️ The roof! Kill the boss and the guards","🧗 قرّب من جدار عالي واكبس «تسلّق»":"🧗 Get close to a tall wall and press “Climb”","💣 ابتعد! الانفجار بعد ثانيتين ونص":"💣 Get away! Explosion in two and a half seconds","الجوهرة مخبأة بجذع شجرة بالمنطقة ":"The gem is hidden in a tree trunk in the area ","🪂 افتح المظلة قبل ما توصل للأرض!":"🪂 Open the parachute before you hit the ground!","🛡️ قف جنب ساتر بلا ما تطخ لتختبي":"🛡️ Stand next to cover without shooting to hide","\n\n🎯 شروط فتح المرحلة الجاية:\n":"\n\n🎯 To unlock the next level:\n","اطلع لسطح العمارة وجيب الجوهرة 🏢":"Reach the roof and grab the gem 🏢","📻 ابتعد واختبئ! الطُّعم رح يشتغل":"📻 Back off and hide! The decoy is about to go off","🚀 ضربة قاذف وحدة دمّرت القاعدة!":"🚀 One rocket destroyed the base!","قوّات الظل خطفت الجواهر النادرة":"Shadow forces have stolen the rare gems","🏕️ دمّر مخازن الذخيرة الباقية: ":"🏕️ Destroy the remaining ammo depots: ","🏕️ تم تدمير مخزن الذخيرة! +60 💵":"🏕️ Ammo depot destroyed! +60 💵","خلّص المرحلة بأقل من 4 دقايق ⏱️":"Finish the level in under 4 minutes ⏱️","⚔️ اقضِ على الأعداء المتبقين: ":"⚔️ Kill the remaining enemies: ","الجوهرة بصندوق مقفول بالمنطقة ":"The gem is in a locked chest in the area ","🕹️ الجويستيك (أو WASD) للحركة":"🕹️ Joystick (or WASD) to move","الحلقة الأولى: خلف خطوط العدو":"Episode One: Behind Enemy Lines","✅ نظّفت الطابق! الدرج انفتح 🪜":"✅ Floor cleared! The stairs are open 🪜","💾 رجعت من نقطة الحفظ: الطابق ":"💾 Back at the checkpoint: floor ","🧗 اضغط «تسلّق» لتطلع عالجدار":"🧗 Press “Climb” to get over the wall","دمّر القاعدة ولاقي الجوهرة 💎":"Destroy the base and find the gem 💎","🔒 الصندوق مقفول، بدك المفتاح":"🔒 The chest is locked — you need the key","📡 الإشارة بأقصاها: احفر هون!":"📡 Signal at maximum: dig here!","اقتل 8 أعداء بالرشاش الصغير":"Kill 8 enemies with the SMG","💎 جيب الجوهرة عالهليبورت 🚁":"💎 Grab the gem on the helipad 🚁","كل مرحلة بتعطيك سلاح جديد،":"Every level gives you a new weapon,","🛒 المتجر: ":"🛒 Shop: ","📻 الأعداء طالعين من السور!":"📻 The enemies are coming off the wall!","اخترق القلعة ودمّر القاعدة":"Breach the fort and destroy the base","⚠️ متأخر! ما في وقت للمظلة":"⚠️ Too late! No time for the parachute","وخبّتها جوّا قلاع محصّنة،":"and hidden them inside fortified compounds,","🗼 سكّتت برج الرشاش! +30 💵":"🗼 Gun tower silenced! +30 💵","💥 كنت قريب كتير! −30 صحة":"💥 You were too close! −30 health","🚁 الهليكوبتر جاية تشيلك!":"🚁 The helicopter is coming to pick you up!","اقضِ على معسكر المتمردين":"Wipe out the rebel camp","دمّر كل مخازن الذخيرة 🏕️":"Destroy every ammo depot 🏕️","اقتل 12 عدو بالبندقية M4":"Kill 12 enemies with the M4","💥 كنت قريب كتير! −25 صحة":"💥 You were too close! −25 health","🕳️ عم تسقط! افتح المظلة":"🕳️ You're falling! Open the parachute","🔓 كمّلت الشرط! المرحلة ":"🔓 Objective complete! Level ","ما في دعم… وما في رجعة.":"No backup… and no way back."," جلوس: أبطأ وأصعب تنصاب":" Crouch: slower, harder to hit","تابع للمرحلة التالية 🕳️":"On to the next level 🕳️","⛏️ في شي تحت التراب... ":"⛏️ Something's under the dirt... ","🩸 أكياس الدم بتزيد صحتك":"🩸 Blood bags restore your health","🔊 اكبس عالشاشة للموسيقى":"🔊 Tap the screen for music","اقتل 2 مقتحمين بالشوتغن":"Kill 2 rushers with the shotgun","اقتل الزعيم المدرّع ☠️":"Kill the armored boss ☠️","🕳️ ظهرت حفرة قريبة منك":"🕳️ A hole has appeared near you","اقتل 5 أعداء بالقاذف 🚀":"Kill 5 enemies with the launcher 🚀","اقتل 8 أعداء بالمسدس 🔫":"Kill 8 enemies with the pistol 🔫","⚡ مقتحم جاي عليك ركض!":"⚡ A rusher is charging at you!","✈️ اضغط «إنزال» لتقفز":"✈️ Press “Jump” to bail out","\n\n🔓 انفتحت المرحلة ":"\n\n🔓 Unlocked level ","دمّر القاعدة المعادية":"Destroy the enemy base","💥 انفتح الباب، اقتحم!":"💥 The gate is open — storm in!","🕳️ الحفرة لسّا ناطرتك":"🕳️ The hole is still waiting for you","ادعس 6 أعداء بالشاحنة 🚚":"Run over 6 enemies 🚚","وإلها شرط لازم تكمّله":"and an objective you must complete","مهمّتك: تخترق السور،":"Your mission: breach the wall,",".\nالمفتاح بالمنطقة ":".\nThe key is in the area ","💣 الشاحنة داست على لغم!":"💣 The vehicle hit a mine!","ما في شي تحت هالركام":"Nothing under this rubble","🛒 المتجر والخزانة · ":"🛒 Shop & wardrobe · ","▶️ كمّل من المرحلة ":"▶️ Continue from level "," ثانية\nالمكافأة: +":" s\nReward: +","💥 تم تدمير القاعدة!":"💥 Base destroyed!"," 🪙\nمكافأة البحث: +":" 🪙\nSearch bonus: +"," · ⚔️ نظّف الطابق: ":" · ⚔️ clear the floor: ","💾 نقطة حفظ: الطابق ":"💾 Checkpoint: floor ","نظارة فوق البنفسجية":"UV goggles","💣 دست على لغم! −45":"💣 You stepped on a mine! −45","−10% من الضرر عليك":"−10% damage taken","🪓 قرّب من جذع شجرة":"🪓 Get close to a tree trunk","⚠️ انتبهوا للخدعة!":"⚠️ They saw through the trick!"," · ✈️ اضغط «إنزال»":" · ✈️ press “Jump”","🔑 ما معك مفتاح بعد":"🔑 You don't have the key yet","🔥 الشاحنة انفجرت! −25":"🔥 The vehicle blew up! −25","💎 تم إيجاد الجوهرة":"💎 Gem found","دمّر مركز القيادة":"Destroy the command center"," نظيف: روح عالدرج":" clear: head for the stairs","🩸 كيس دم: +35 صحة":"🩸 Blood bag: +35 health","💣 ابتعد عن الباب!":"💣 Get away from the gate!","🧤 ما في ركام قريب":"🧤 No rubble nearby","🔑 قرّب من الصندوق":"🔑 Get close to the chest","العمارة المهجورة":"The Abandoned Building","وترجّع الجوهرة 💎":"and bring back the gem 💎","🪂 افتح المظلة · ":"🪂 Open parachute · ","لتفتح يلي بعدها.":"to unlock the next one.","بالتوفيق يا بطل":"Good luck, hero","تعليمات الميدان":"Field Manual","✈️ ابدأ الإنزال":"✈️ Start the drop","🔑 لقيت المفتاح!":"🔑 Found the key!","🩹 صحة +30  🪙 +2":"🩹 Health +30  🪙 +2","💎 لقيت الجوهرة!":"💎 Found the gem!","المقاتل الملثّم":"The Masked Fighter"," | 👹 الأعداء: ":" | 👹 Enemies: ","محتمي خلف ساتر":"In cover","👕 اللبس الأصلي":"👕 Default outfit","⬆️ سكّر المتجر":"⬆️ Close shop","✅ المنطقة آمنة":"✅ Area secure","عمليات الجوهرة":"GEM OPERATIONS","قائد المستعمرة":"Colony Commander"," (زر 🔭 للسكوب)":" (🔭 button for the scope)"," من جهة اليمين":", right side","إعادة المحاولة":"Retry"," من جهة اليسار":", left side","تدمّر القاعدة،":"destroy the base,","💎 مهمة الجوهرة":"💎 The gem mission","📻 إلهاء الحراس":"📻 Distract the guards","❌ فشلت المهمة":"❌ Mission failed","🔫 سلاح جديد: ":"🔫 New weapon: ","🪖 خوذة عسكرية":"🪖 Combat helmet","−10% من الضرر":"−10% damage","الذئب الرمادي":"The Grey Wolf"," · 🏕️ مخازن: ":" · 🏕️ depots: ","هالشجرة فاضية":"This tree is empty","مقاتل الشوارع":"Street Fighter","✅ تمت المهمة ":"✅ Mission complete ","\nوقت البحث: ":"\nSearch time: ","صيّاد الأبراج":"Tower Hunter","🖤 أسود عمليات":"🖤 Black ops","هالصخرة فاضية":"This rock is empty","عيد المرحلة 🔁":"Replay level 🔁","📡 قوة الإشارة":"📡 Signal strength","🪂 افتح المظلة":"🪂 Open parachute","جندي الإنزال":"Paratrooper","قنّاصة ثقيلة":"Heavy sniper","🦺 سترة واقية":"🦺 Body armor","🆕 لعبة جديدة":"🆕 New game","🌿 مموّه أخضر":"🌿 Green camo","قنّاصة بسكوب":"Scoped sniper","القط المقاتل":"The Fighting Cat","الدب المحارب":"The Warrior Bear","🕶️ نظارة شمس":"🕶️ Sunglasses","💣 فجّر الباب":"💣 Blow the gate","إزالة الركام":"Clear rubble","−8% من الضرر":"−8% damage","ما في شي هون":"Nothing here","تبديل السلاح":"Switch weapon","قلعة الساحل":"Coastal Fort","💥 طلقة أقوى":"💥 Stronger rounds","إطلاق النار":"Fire","💎 الجواهر: ":"💎 Gems: ","❤️ صحة أكتر":"❤️ More health","🔥 رمي أسرع":"🔥 Faster fire","🎯 دقة":"🎯 Accuracy","👟 ركض أسرع":"👟 Faster running","قائد النخبة":"Elite Commander","صياد الجبال":"Mountain Hunter","حارس الساحل":"Coast Guard"," قرب الطريق":" near the road","ابدأ البحث":"Start searching","ملك الأسود":"King of Lions","🎒 شنطة ضهر":"🎒 Backpack","سائق الشاحنة":"The Driver","حفظ اللعبة":"Save game","الكوماندوز":"The Commando","لعبة جديدة":"New game","⭐ المراحل":"⭐ Levels","🏆 الأرقام":"🏆 Records","المراحل":"Levels","الاهتزاز":"Vibration","التعليم":"Training","إغلاق":"Close","🔓 المرحلة ":"🔓 Level ","قاذف ثقيل":"Heavy launcher","المستعمرة":"The Colony","🏜️ صحراوي":"🏜️ Desert","🪜 الطابق ":"🪜 Floor ","رشاش صغير":"SMG","🏢 الطابق ":"🏢 Floor ","بندقية M4":"M4 rifle","✔ الأقصى":"✔ Max","الجنوبية":"south","🎖️ بيريه":"🎖️ Beret","🛒 المتجر":"🛒 Shop","الشمالية":"north","+20% ضرر":"+20% damage","المرحلة ":"Level ","🧢 طاقية":"🧢 Cap","المقاتل":"Fighter","المهمة ":"Mission ","المتسلل":"The Infiltrator","المدينة":"The City","🪂 إنزال":"🪂 Jump","⬅️ رجوع":"⬅️ Back","✔ لابسه":"✔ Wearing","+15 صحة":"+15 health","القنبلة":"Bomb","+20 صحة":"+20 health","المفتاح":"Key","🚙 اركب":"🚙 Get in","الوسطى":"centre","الجبال":"The Mountains","شكل بس":"Cosmetic","✨ ذهبي":"✨ Gold","🛡️ درع":"🛡️ Armor","🚶 انزل":"🚶 Get out","الغابة":"The Forest","انبطاح":"Prone","المعول":"Pickaxe","قنبلة":"Bomb","مفتاح":"Key","شوتغن":"Shotgun","الفأس":"Axe","الصوت":"Sound","قتال قريب":"Melee","الجودة":"Quality","تسلّق":"Climb","مسدس":"Pistol","جلوس":"Crouch","سكوب":"Scope","البس":"Wear","معول":"Pickaxe"," من ":" of ","وقوف":"Stand","قفز":"Jump","فأس":"Axe","🚚 قدرة جديدة: شاحنة عسكرية!":"🚙 New ability: a military vehicle!","🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون":"🕹️ ⬆️ gas · ⬇️ brake & reverse · ⬅️➡️ steer","💥 ادعس الأعداء، والشاحنة بتحميك من نص الطلقات":"💥 Run enemies over — it blocks half the bullets","💣 انتبه: الألغام بتضرب الشاحنة":"💣 Careful: mines hurt it","🏢 عمارة مهجورة من 12 طابق":"🏢 An abandoned 12-floor building","🪜 نظّف كل طابق لتنفتح الدرج":"🪜 Clear each floor to unlock the stairs","☠️ الزعيم والجوهرة عالسطح":"☠️ The boss and the gem are on the roof","💾 نقاط حفظ بالطابق 5 و 9":"💾 Checkpoints on floors 5 and 9","الجوهرة مدفونة تحت التراب.":"The gem is buried in the dirt.","كاشف المعادن شغّال: كل ما صفّر أسرع كنت أقرب.":"The metal detector beeps faster as you get closer.","احفر بالمعول ⛏️":"Dig with the pickaxe ⛏️","الجوهرة تحت أنقاض القاعدة.":"The gem is under the base's rubble.","النظارة 🕶️ بتبيّن آثار أقدام متوهجة.":"The goggles 🕶️ reveal glowing footprints.","أزل الركام 🧤":"Clear the rubble 🧤","🏕️ موقع عدو برّا القلعة فيه مخزن ذخيرة":"🏕️ An enemy camp outside the fort with an ammo depot","🗼 برج رشاش فوق السور":"🗼 A machine-gun tower on the wall","🔫 بتبدأ بالرشاش":"🔫 You start with the SMG","🏜️ مستعمرة بالصحرا":"🏜️ A desert colony","🛰️ قباب ووحدات سكن وبرج اتصالات":"🛰️ Domes, habitat units and a radio tower","🏕️ أربع مواقع و☠️ زعيم":"🏕️ Four camps and a ☠️ boss","🐱 بلّشت مراحل الحيوانات!":"🐱 The animal levels begin!","🌲 رجعة عالغابة بس أصعب":"🌲 Back to the forest, but harder","🔒 لسا ما كملت الشروط.":"🔒 Objective not completed yet.","رح تعيد هالمرحلة بنفس المقاتل لحتى تكمّلها.":"You'll replay this level with the same fighter until you do.","النظارة 🕶️ بتكشف علامتها، والقنبلة 💣 بتفجرها.":"The goggles 🕶️ reveal its mark, and the bomb 💣 blows it open.","ابتعد قبل الانفجار!":"Stand back before it explodes!","🏙️ حرب شوارع بالمدينة":"🏙️ Street fighting in the city","🏚️ بنايات مهدّمة وسيارات محروقة":"🏚️ Ruined buildings and burnt-out cars","☠️ زعيم مدرّع":"☠️ An armored boss","🏕️ موقعين برّا القلعة":"🏕️ Two camps outside the fort","💣 ألغام مدفونة بالأرض (انتبه للضو الأحمر)":"💣 Buried mines (watch for the red light)","⛰️ بين الجبال التلجية":"⛰️ Among the snowy mountains","🪨 صخور كبيرة تتخبى وراها":"🪨 Big rocks to hide behind","🏕️ تلت مواقع":"🏕️ Three camps","علامتها السرية بتبين بالنظارة 🕶️ بس.":"Its secret mark only shows with the goggles 🕶️.","اقطع الشجرة بالفأس 🪓":"Cut the tree down with the axe 🪓","🏖️ قلعة على شط البحر":"🏖️ A fort on the seashore","🌴 نخل وكثبان رمل":"🌴 Palms and sand dunes","🏕️ موقعين و🗼 برجين":"🏕️ Two camps and 🗼 two towers","🗼 برجين رشاش":"🗼 Two gun towers","💣 ألغام أكتر":"💣 More mines","🚀 بتبدأ بالقاذف":"🚀 You start with the launcher","🦁 المرحلة الملكية بالصحرا":"🦁 The royal level in the desert","💣 أكتر ألغام":"💣 The most mines","☠️ الزعيم الأخير":"☠️ The final boss"," وما بيبين إلا بالنظارة 🕶️":" and only shows with the goggles 🕶️","بعدها افتح الصندوق بالمفتاح 🔑":"Then open the chest with the key 🔑","🐺 الذئب بيصطاد بالمدينة":"🐺 The wolf hunts in the city","🗼 أبراج بكل زاوية":"🗼 Towers on every corner","🏕️ أربع مواقع":"🏕️ Four camps","🗼 رشاش عكل برج":"🗼 A gun on every tower","☠️ زعيم مدرّع جوا القلعة":"☠️ An armored boss inside the fort","🐻 الدب نازل عالجبال":"🐻 The bear comes down the mountains","🎯 شروط فتح المرحلة الجاية:":"🎯 To unlock the next level:","🔓 انفتحت المرحلة ":"🔓 Unlocked level ","المفتاح بالمنطقة ":"The key is in the area "," ثانية":" s","المكافأة: +":"Reward: +","مكافأة البحث: +":"Search bonus: +","وقت البحث: ":"Search time: ","🎬 ارجع للحياة (إعلان)":"🎬 Revive (watch an ad)","🎬 ضاعف المكافأة (إعلان) +":"🎬 Double the reward (watch an ad) +","💪 رجعت! عندك ثانيتين حماية":"💪 You're back! Two seconds of protection","⚠️ الإعلان مش متاح هلق":"⚠️ No ad available right now","💰 تضاعفت المكافأة!":"💰 Reward doubled!","🔫 M4 الذهبية":"🔫 Golden M4","أسرع 30% وأقوى 20% (بالبندقية M4)":"30% faster, 20% stronger (with the M4)","🦁 الأسد الذهبي":"🦁 The Golden Lion","مقاتل سرّي بكل المراحل":"Secret fighter in every level","🌈 مظلة قوس قزح":"🌈 Rainbow parachute","💎 خزنة الجواهر (":"💎 Gem vault (","✔ مفعّل":"✔ On","فعّل":"Turn on","💎 ارجع للحياة بجوهرة (":"💎 Revive with a gem (","🏊 عم تسبح: أبطأ، وما فيك تطخ":"🏊 Swimming: slower, and you can't shoot","الغطّاس":"The Diver","اسبح للرصيف ودمّر مخزن الذخيرة البحري 🏊":"Swim to the pier and destroy the sea ammo depot 🏊","🏊 قدرة جديدة: السباحة!\n🌊 فوت عالبحر واسبح، بس ما فيك تطخ وإنت بالمي\n🛳️ رصيف عدو بالبحر شرق القلعة، فيه مخزن ذخيرة":"🏊 New ability: swimming!\n🌊 Go into the sea and swim — but you can't shoot in the water\n🛳️ An enemy pier in the sea east of the fort, with an ammo depot","🏊 قدرة جديدة: السباحة!":"🏊 New ability: swimming!","🌊 فوت عالبحر واسبح، بس ما فيك تطخ وإنت بالمي":"🌊 Go into the sea and swim — but you can't shoot in the water","🛳️ رصيف عدو بالبحر شرق القلعة، فيه مخزن ذخيرة":"🛳️ An enemy pier in the sea east of the fort, with an ammo depot","🚁 اركب الهليكوبتر":"🚁 Board the helicopter","🛬 انزل هون":"🛬 Land here","⏬ عم تنزل...":"⏬ Landing...","🚁 الجويستيك: ⬆️ لقدّام ⬇️ لورا ⬅️➡️ لف · ⬆️⬇️ الارتفاع بالزرّين · زر النار بيطخ عالأعداء تحت · «انزل هون» لتنزل":"🚁 Joystick: ⬆️ forward ⬇️ back ⬅️➡️ turn · altitude with the ⬆️⬇️ buttons · the fire button shoots enemies below · “Land here” to land","🔥 الهليكوبتر انضربت ووقعت! −30":"🔥 The helicopter was shot down! −30","طيّار الهليكوبتر":"The Helicopter Pilot","دمّر مخازن الذخيرة البعيدة الأربعة 🚁":"Destroy the four far-away ammo depots 🚁","🚁 قدرة جديدة: هليكوبتر!\n🗺️ طير فوق الخريطة وانزل قرب مواقع العدو\n🏕️ أربع مخازن ذخيرة بعيدة بأطراف الخريطة":"🚁 New ability: a helicopter!\n🗺️ Fly over the map and land near enemy positions\n🏕️ Four ammo depots far out at the edges of the map","🚁 قدرة جديدة: هليكوبتر!":"🚁 New ability: a helicopter!","🗺️ طير فوق الخريطة وانزل قرب مواقع العدو":"🗺️ Fly over the map and land near enemy positions","🏕️ أربع مخازن ذخيرة بعيدة بأطراف الخريطة":"🏕️ Four ammo depots far out at the edges of the map","✈️ اركب الـ F-14":"✈️ Board the F-14","🪂 اقفز بالمظلة":"🪂 Eject","✈️ الجويستيك: ⬆️ طلوع ⬇️ نزول ⬅️➡️ لف · ⏩⏪ السرعة · زر النار بيطلق صواريخ عالأهداف · «اقفز» بتنزل بالمظلة":"✈️ Joystick: ⬆️ climb ⬇️ dive ⬅️➡️ turn · ⏩⏪ speed · the fire button launches missiles at targets · “Eject” drops you by parachute","🔥 الطيارة انضربت! اقفز…":"🔥 The jet was hit! Ejecting…","✈️ طيارة F-14 جديدة رجعت عالأرض":"✈️ A new F-14 is back on the ground","🚁 أسقطت هليكوبتر عدو! +100 💵":"🚁 Enemy helicopter down! +100 💵","⚠️ صاروخ جاي عليك! تحرّك":"⚠️ Missile incoming! Move","صقر الجو":"Sky Hawk","أسقط الهليكوبترين ودمّر المخازن الأربعة ✈️":"Shoot down both helicopters and destroy the four depots ✈️","✈️ قدرة جديدة: طيارة F-14!\n🚀 بتطير بسرعة وبتطلق صواريخ عالأهداف\n🚁 هليكوبترات عدو سودا بتلاحقك · 🪂 بتقفز بالمظلة وين ما بدك":"✈️ New ability: an F-14 jet!\n🚀 Fly fast and launch missiles at targets\n🚁 Black enemy helicopters hunt you · 🪂 eject by parachute anywhere","✈️ قدرة جديدة: طيارة F-14!":"✈️ New ability: an F-14 jet!","🚀 بتطير بسرعة وبتطلق صواريخ عالأهداف":"🚀 Fly fast and launch missiles at targets","🚁 هليكوبترات عدو سودا بتلاحقك · 🪂 بتقفز بالمظلة وين ما بدك":"🚁 Black enemy helicopters hunt you · 🪂 eject by parachute anywhere","🛡️ اركب الدبابة":"🛡️ Board the tank","🚶 انزل من الدبابة":"🚶 Exit the tank","🛡️ ⬆️ لقدّام · ⬇️ لورا · ⬅️➡️ بتلف بمحلها · زر النار = قذيفة مدفع (كل 2 ثانية) · بتهد الأبراج والمخازن":"🛡️ ⬆️ forward · ⬇️ reverse · ⬅️➡️ turn on the spot · fire = cannon shell (every 2 s) · it levels towers and depots","💣 الدبابة داست على لغم!":"💣 The tank hit a mine!","🔥 الدبابة انضربت وخربت! −30":"🔥 The tank was destroyed! −30","قائد الدبابة":"Tank Commander","دمّر كل الأبراج والمخازن 🛡️":"Destroy every tower and depot 🛡️","🛡️ قدرة جديدة: دبابة T-72!\n💥 مدفعها بيهد الأبراج والمخازن بضربة أو تنتين\n🔫 رصاص العدو ما بيأثّر فيها كتير، بس انتبه من الألغام":"🛡️ New ability: a T-72 tank!\n💥 Its cannon levels towers and depots in one or two hits\n🔫 Enemy bullets barely scratch it, but watch out for mines","🛡️ قدرة جديدة: دبابة T-72!":"🛡️ New ability: a T-72 tank!","💥 مدفعها بيهد الأبراج والمخازن بضربة أو تنتين":"💥 Its cannon levels towers and depots in one or two hits","🔫 رصاص العدو ما بيأثّر فيها كتير، بس انتبه من الألغام":"🔫 Enemy bullets barely scratch it, but watch out for mines","🚤 اركب الزورق":"🚤 Board the boat","🚶 انزل من الزورق":"🚶 Leave the boat","🚤 ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · فيك تطخ وإنت سايق · دمّر زوارق العدو والبارجة":"🚤 ⬆️ gas · ⬇️ brake & reverse · ⬅️➡️ steer · you can shoot while driving · sink the enemy boats and the battleship","🔥 الزورق انفجر! −20 · كمّل سباحة":"🔥 The boat blew up! −20 · keep swimming","🚤 غرّقت زورق عدو! +60 💵":"🚤 Enemy boat sunk! +60 💵","🚢 البارجة غرقت! +200 💵":"🚢 The battleship sank! +200 💵","⚠️ البارجة عم تقصفك! ضل تتحرّك":"⚠️ The battleship is shelling you! Keep moving","قبطان البحر":"Sea Captain","غرّق زوارق العدو التلاتة والبارجة 🚢":"Sink the three enemy boats and the battleship 🚢","🚤 قدرة جديدة: زورق سريع!\n🌊 سوق بالبحر وطخ وإنت سايق\n🚢 تلات زوارق عدو وبارجة حربية بتقصفك من البحر":"🚤 New ability: a speedboat!\n🌊 Drive at sea and shoot while driving\n🚢 Three enemy boats and a battleship shelling you from the sea","🚤 قدرة جديدة: زورق سريع!":"🚤 New ability: a speedboat!","🌊 سوق بالبحر وطخ وإنت سايق":"🌊 Drive at sea and shoot while driving","🚢 تلات زوارق عدو وبارجة حربية بتقصفك من البحر":"🚢 Three enemy boats and a battleship shelling you from the sea"},I18K=Object.keys(I18N_EN).sort((a,b)=>b.length-a.length),ARX=/[\u0600-\u06FF]/;
function TR(v){if(LANG!=='en'||!v||!ARX.test(v))return v;for(const k of I18K)if(v.indexOf(k)>=0)v=v.split(k).join(I18N_EN[k]);return v.replace(/(\d)م\b/g,'$1m').replace(/(\d)م(?=[^\u0600-\u06FF]|$)/g,'$1m')}
(()=>{const EMAP={"🏕️": "camp", "🏕": "camp", "💣": "bomb", "💎": "gem", "💥": "blast", "🕶️": "uv", "🕶": "uv", "🔑": "key", "🗼": "tower", "🕳️": "hole", "🕳": "hole", "🎯": "target", "💵": "cash", "🔫": "rifle", "☠️": "skull", "☠": "skull", "🪓": "axe", "🪂": "chute", "📻": "radio", "✅": "check", "⇄": "swap", "⛏️": "pick", "⛏": "pick", "🧤": "hand", "🔓": "unlock", "🪙": "coin", "💾": "save", "❌": "cross", "🛡️": "shield", "🛡": "shield", "★": "star", "☆": "star0", "🩸": "blood", "🔒": "lock", "📡": "dish", "📍": "pin", "✈️": "plane", "✈": "plane", "🆕": "", "❤️": "heart", "❤": "heart", "🛒": "cart", "✔": "check", "⚠️": "warn", "⚠": "warn", "👹": "enemy", "🚀": "launcher", "🌲": "pine", "🏖️": "palm", "🏖": "palm", "🌴": "palm", "⛰️": "mountain", "⛰": "mountain", "🪨": "rock", "🏙️": "city", "🏙": "city", "🏚️": "ruin", "🏚": "ruin", "🏜️": "desert", "🏜": "desert", "🛰️": "dish", "🛰": "dish", "⬅️": "arrowl", "⬅": "arrowl", "🔁": "repeat", "🩹": "bandage", "⚔️": "swords", "⚔": "swords", "🏰": "castle", "💪": "shield", "⬇": "prone", "⤴": "jump", "🧎": "crouch", "🧍": "jump", "💰": "cash", "🩺": "bandage", "🔥": "blast", "💀": "skull"};const ERX=new RegExp('('+["🏕️", "🕶️", "🕳️", "☠️", "⛏️", "🛡️", "✈️", "❤️", "⚠️", "🏖️", "⛰️", "🏙️", "🏚️", "🏜️", "🛰️", "⬅️", "⚔️", "🏕", "💣", "💎", "💥", "🕶", "🔑", "🗼", "🕳", "🎯", "💵", "🔫", "☠", "🪓", "🪂", "📻", "✅", "⇄", "⛏", "🧤", "🔓", "🪙", "💾", "❌", "🛡", "★", "☆", "🩸", "🔒", "📡", "📍", "✈", "🆕", "❤", "🛒", "✔", "⚠", "👹", "🚀", "🏖", "🌴", "⛰", "🪨", "🏙", "🏚", "🏜", "🛰", "⬅", "🔁", "🩹", "⚔", "🏰", "💪", "⬇", "⤴", "🧎", "🧍", "💰", "🩺", "🔥", "💀", "🌲"].map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\uFE0F?','g');
 const fix=t=>{let v=t.nodeValue;if(!v||!t.parentNode)return;if(LANG==='en'&&ARX.test(v)){const w=TR(v);if(w!==v){t.nodeValue=w;v=w}}ERX.lastIndex=0;if(!ERX.test(v))return;ERX.lastIndex=0;if(t.parentNode.closest&&t.parentNode.closest('svg,script,style,title'))return;
  const f=document.createDocumentFragment();let last=0,m;while((m=ERX.exec(v))){if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));const n=EMAP[m[1]];if(n){const sp=document.createElement('span');sp.className='ei';sp.innerHTML='<svg class="ic" direction="ltr"><use href="#i-'+n+'"/></svg>';f.appendChild(sp)}last=m.index+m[0].length}
  if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));t.parentNode.replaceChild(f,t)};
 const tree=el=>{if(el.closest&&el.closest('svg,script,style'))return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fix)};
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(n=>n.nodeType===3?fix(n):n.nodeType===1&&tree(n))}}).observe(document.body,{subtree:true,childList:true,characterData:true});tree(document.body)})();

const $=i=>document.getElementById(i),K={},dd=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),rnd=(a,b)=>a+Math.random()*(b-a);
const NAMES=['دمّر القاعدة المعادية','دمّر مركز القيادة','اقضِ على معسكر المتمردين'];
/* أسلحة اللاعب: كل مرحلة بتعطيك سلاح جديد (lv) وبيضل معك للمراحل الجاية.
   slot = وضعية المسك (0 مسدس، 1 بندقية، 2 قاذف)، m = الموديل، pel = خرطوش الشوتغن، zoom = سكوب، range = مدى التصويب */
const W=[{n:'مسدس',slot:0,r:.35,d:1,s:.02,lv:1,ic:'pistol',snd:0,m:'rev'},
 {n:'رشاش صغير',slot:1,r:.08,d:.7,s:.13,lv:2,ic:'rifle',snd:1,m:'smg'},
 {n:'شوتغن',slot:1,r:.8,d:1.1,s:.2,pel:5,lv:3,ic:'rifle',snd:0,m:'sg'},
 {n:'بندقية M4',slot:1,r:.12,d:1.2,s:.06,lv:4,ic:'rifle',snd:1,m:'m4'},
 {n:'قاذف ثقيل',slot:2,r:.55,d:4,s:.03,lv:5,ic:'launcher',snd:2},
 {n:'قنّاصة بسكوب',slot:1,r:1.1,d:7,s:.004,lv:6,ic:'rifle',snd:0,m:'snp',zoom:2.6,range:46},
 {n:'قنّاصة ثقيلة',slot:1,r:1.5,d:12,s:.002,lv:7,ic:'rifle',snd:0,m:'awp',zoom:3.6,range:58}];
const OWN=()=>W.map((w,i)=>i).filter(i=>W[i].lv<=Math.min(NGP>0?LV.length:mission,LV.length)) /* بلعبة جديدة+ بتضل كل الأسلحة معك */,nextW=()=>{const o=OWN();return o[(o.indexOf(wi)+1)%o.length]};
let mission=1,cash=0,gold=0,state='menu',jumped=false,T=0,hp=100,wi=0,wmax=0,cd=0,fb=false,fx=0,fz=-1,base=null,plane=null,chute=null,spawnT=0,crateT=5,cb=null,shotT=9,birdT=2,covered=false,pjv=0;
const en=[],bul=[],coins=[],crates=[],fxs=[],dead=[];
/* ===== الترقيات: بتنشترى بين المهمات وبتنحفظ مع المصاري والدهب ===== */
const U={hp:0,dmg:0,arm:0,start:0,rof:0,acc:0,spd:0};
/* ترقيات السلاح والمقاتل: سرعة الرمي، الدقة، سرعة الركض */
const rofM=()=>1-.06*(U.rof||0),accM=()=>1-.15*(U.acc||0),spdM=()=>(1+.05*(U.spd||0))*(1+.06*(typeof PK==='object'&&PK?PK.spd||0:0));
/* ===== الخزانة: ملابس وإكسسوارات بالذهب. بتنشرى مرة وحدة وبتنلبس على كل المقاتلين. قطعة وحدة بكل خانة =====
   tint = لون اللبس (بيضرب بألوان الموديل)، arm = تخفيف الضرر، hp = صحة زيادة */
const WARD=[{id:'o0',slot:'outfit',n:'👕 اللبس الأصلي',c:0},{id:'o1',slot:'outfit',n:'🌿 مموّه أخضر',c:15,tint:0x8fb070},{id:'o2',slot:'outfit',n:'🏜️ صحراوي',c:15,tint:0xf2d6a0},
 {id:'o3',slot:'outfit',n:'🖤 أسود عمليات',c:20,tint:0x4a4c52},{id:'o4',slot:'outfit',n:'✨ ذهبي',c:60,tint:0xffd25a,glow:0x2a1d00},
 {id:'h1',slot:'head',n:'🪖 خوذة عسكرية',c:25,arm:.08,t:'−8% من الضرر'},{id:'h2',slot:'head',n:'🧢 طاقية',c:10},{id:'h3',slot:'head',n:'🎖️ بيريه',c:12},
 {id:'e1',slot:'eyes',n:'🕶️ نظارة شمس',c:10},{id:'b1',slot:'back',n:'🎒 شنطة ضهر',c:30,hp:15,t:'+15 صحة'},{id:'v1',slot:'body',n:'🦺 سترة واقية',c:35,arm:.1,t:'−10% من الضرر'}];
let WR={own:['o0'],eq:{outfit:'o0'}};
const wearOn=()=>Object.values(WR.eq).map(id=>WARD.find(w=>w.id===id)).filter(Boolean),wearArm=()=>wearOn().reduce((a,w)=>a+(w.arm||0),0),wearHp=()=>wearOn().reduce((a,w)=>a+(w.hp||0),0);
/* ===== شروط فتح المرحلة الجاية: بتضل تلعب نفس المرحلة لحتى تجمع (من أول اللعبة) عدد جواهر ومصاري وأسلحة وقتلى ===== */
let TOP=1,CUR=1,LG=0,KILLS=0,EARN=0,LC=0,UNL=false,HAS=false;
let NGP=0,NGD={}; /* لعبة جديدة+: كم مرة خلّص اللعبة وبلّش من جديد، والمراحل يلي ربحها بهالدورة (طوابقها بتصير ألماس) */
/* خزنة الجواهر: شغلات نادرة بتنشرى بالجواهر بس */
let GV={own:[],eq:{}};
/* القتال القريب: القبضة مع الكل، والعصاية والسيف بينشروا بالذهب */
let MEL={own:['fist'],eq:'fist'};
const MW={fist:{n:['🥊 القبضة','🥊 Fists'],t:['ضربتين ولكمة، والتالتة رمية','Two punches, the third is a throw'],r:1.9,d:1,cd:.34,c:0,ic:'fist'},
 stick:{n:['🏏 العصاية','🏏 Stick'],t:['أقوى وأطول، وبتدوّخ العدو','Stronger, longer reach, stuns enemies'],r:2.4,d:1.7,cd:.42,c:80,ic:'stick'},
 sword:{n:['⚔️ السيف','⚔️ Sword'],t:['الضربة التالتة دايرية، وكبسة مطوّلة بتصدّ الرصاص','Third strike spins, hold to block bullets'],r:2.7,d:2.7,cd:.46,c:250,lv:10,ic:'swords'}};
const GVI=[{id:'g1',n:'🔫 M4 الذهبية',t:'أسرع 30% وأقوى 20% (بالبندقية M4)',c:3},{id:'g2',n:'🦁 الأسد الذهبي',t:'مقاتل سرّي بكل المراحل',c:5},{id:'g3',n:'🌈 مظلة قوس قزح',t:'شكل بس',c:2}];
const SECRET={k:'lion',c:1,fur:0xffcf3a,muz:0xfff0b0,mane:0xd49a12};
const beastOf=m=>GV.eq.g2?SECRET:BEAST[m],goldM4=()=>!!GV.eq.g1&&W[wi]&&W[wi].m==='m4';
let STARS={}; /* أحسن عدد نجوم بكل مرحلة */
/* مكافأة الفصل: ⭐⭐⭐ بكل مراحل الفصل (30/30) بتفتح 5 مراحل لقدّام، مرة وحدة لكل فصل */
let CB=[];
function chapBonus(){const got=[];for(let c=1;c<=10;c++){if(CB.includes(c))continue;let ok=true;for(let m=(c-1)*10+1;m<=c*10;m++)if((STARS[m]||0)<3){ok=false;break}
  if(ok){CB.push(c);const a=TOP;TOP=Math.min(LV.length,TOP+5);if(TOP>a)got.push([c,a+1,TOP])}}return got}
try{const sv=JSON.parse(localStorage.getItem('mk_save'));if(sv){if(sv.gv&&sv.gv.own)GV={own:sv.gv.own,eq:sv.gv.eq||{}};if(sv.mel&&sv.mel.own){MEL={own:[...new Set(['fist',...sv.mel.own])],eq:sv.mel.eq||'fist'};if(!MW[MEL.eq]||!MEL.own.includes(MEL.eq))MEL.eq='fist'}cash=sv.cash|0;NGP=sv.ng|0;NGD=sv.ngd||{};gold=sv.gold|0;Object.assign(U,sv.U);if(sv.wr&&sv.wr.own){WR={own:[...new Set(['o0',...sv.wr.own])],eq:Object.assign({outfit:'o0'},sv.wr.eq)}}TOP=Math.max(1,sv.top|0);CUR=Math.min(TOP,Math.max(1,sv.cur|0||TOP));HAS=true;LG=sv.gems|0;KILLS=sv.kills|0;EARN=sv.earn|0;if(sv.st&&typeof sv.st==='object')STARS=sv.st}if(Array.isArray(sv.cb))CB=sv.cb;}catch(e){}
LC=cash;
/* ===== مهمة اليوم: وحدة كل يوم بالتاريخ المحلي، جايزتها ذهب وكاش، وكل ما تكمّل أيام ورا بعض بتكبر الجايزة ===== */
const DAYK={kill:['☠️ اقتل %n عدو','☠️ Kill %n enemies',n=>25+n*5],win:['🏁 خلّص %n مراحل','🏁 Complete %n levels',n=>2+(n>2)],star3:['⭐ خلّص مرحلة بـ3 نجوم','⭐ Finish a level with 3 stars',()=>1],
 fast:['⏱️ خلّص مرحلة بأقل من دقيقتين','⏱️ Finish a level in under 2 minutes',()=>1],hp:['❤️ خلّص %n مراحل وصحتك فوق النص','❤️ Finish %n levels with health above half',n=>1+(n>2)],td:['🤫 أسقط %n أعداء من ورا بصمت','🤫 Silently take down %n enemies from behind',n=>3+n]};
function dayKey(t){const d=t||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
let DAY=null;
function dayLoad(){try{DAY=JSON.parse(localStorage.getItem('mk_day')||'null')}catch(e){DAY=null}const k=dayKey();if(DAY&&DAY.d===k)return;
 let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))|0;const r=srand(h),ks=Object.keys(DAYK),kk=ks[Math.floor(r()*ks.length)],lv=Math.floor(r()*4);
 DAY={d:k,k:kk,n:DAYK[kk][2](lv),p:0,done:0,st:DAY?DAY.st||0:0,last:DAY?DAY.last||'':''};daySave()}
function daySave(){try{localStorage.setItem('mk_day',JSON.stringify(DAY))}catch(e){}}
function dayText(){const T=DAYK[DAY.k];return tl(T[0],T[1]).replace('%n',DAY.n)}
function dayPrize(){const s=Math.min(7,DAY.done?DAY.st:(DAY.last===dayKey(new Date(Date.now()-864e5))?DAY.st+1:1));return{g:25+s*10,c:500+s*250,s}}
function dayAdd(k,v){weekAdd(k,v);if(!DAY)dayLoad();if(DAY.d!==dayKey()){DAY=null;dayLoad()}if(DAY.done||DAY.k!==k||!v)return;DAY.p=Math.min(DAY.n,DAY.p+v);
 if(DAY.p>=DAY.n){const pz=dayPrize();DAY.done=1;DAY.st=pz.s;DAY.last=DAY.d;gold+=pz.g;cash+=pz.c;SND.win&&SND.win();
  setTimeout(()=>toast('🗓️ '+tl('خلّصت مهمة اليوم! ','Daily mission done! ')+'+'+pz.g+' 🪙 +'+pz.c+' 💵'+(pz.s>1?' · 🔥 '+pz.s+tl(' أيام ورا بعض',' day streak'):'')),k==='kill'?0:1800);if(typeof hud==='function')hud();save()}
 daySave();dayUI()}
/* ===== مهمات الأسبوع (3 أهداف، كل واحد إلو جايزة) + هدية الدخول اليومية (بتكبر كل يوم ورا بعض لـ7 أيام) ===== */
const WKG=[{k:'kill',n:150,t:['اقتل %n عدو','Kill %n enemies'],pz:{g:40}},{k:'win',n:10,t:['اربح %n مراحل','Win %n levels'],pz:{c:2000,g:20}},{k:'star3',n:5,t:['خلّص %n مراحل بـ3 نجوم','Finish %n levels with 3 stars'],pz:{gm:3}}];
function weekKey(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return dayKey(d)} /* الأسبوع بيبلّش الاتنين */
let WK=null,WKO=false; /* مهمات الأسبوع مطويّة بالقائمة لحتى ما تغطّي المقاتل */
function weekLoad(){try{WK=JSON.parse(localStorage.getItem('mk_week')||'null')}catch(e){WK=null}const k=weekKey();if(!WK||WK.w!==k)WK={w:k,p:{},got:{}};}
function weekSave(){try{localStorage.setItem('mk_week',JSON.stringify(WK))}catch(e){}}
const pzTxt=z=>[z.c?'+'+z.c+' 💵':'',z.g?'+'+z.g+' 🪙':'',z.gm?'+'+z.gm+' 💎':''].filter(Boolean).join(' ');
function weekAdd(k,v){if(!v)return;if(!WK||WK.w!==weekKey())weekLoad();const G=WKG.find(x=>x.k===k);if(!G||WK.got[k])return;
 WK.p[k]=Math.min(G.n,(WK.p[k]||0)+v);
 if(WK.p[k]>=G.n){WK.got[k]=1;const z=G.pz;cash+=z.c||0;gold+=z.g||0;if(z.gm)gems+=z.gm;if(!play('record',.8))SND.win&&SND.win();
  setTimeout(()=>toast('📅 '+tl('خلّصت مهمة الأسبوع! ','Weekly mission done! ')+pzTxt(z)),k==='kill'?300:2600);if(typeof hud==='function')hud();save()}
 weekSave();if($('intro')&&$('intro').style.display!=='none')dayUI()}
function loginPrize(d){return{c:150*d,g:2*d,gm:d>=7?2:d>=4?1:0}}
function loginDays(){let L;try{L=JSON.parse(localStorage.getItem('mk_login')||'null')}catch(e){}L=L||{last:'',n:0};const t=dayKey(),y=dayKey(new Date(Date.now()-864e5));return{L,can:L.last!==t,next:L.last===y?L.n%7+1:1}}
function loginClaim(){const o=loginDays();if(!o.can)return;const z=loginPrize(o.next);o.L={last:dayKey(),n:o.next};try{localStorage.setItem('mk_login',JSON.stringify(o.L))}catch(e){}
 cash+=z.c;gold+=z.g;if(z.gm)gems+=z.gm;initAudio();if(!play('chest',.9))SND.pick();toast('🎁 '+tl('هدية اليوم ','Daily gift ')+o.next+'/7 '+pzTxt(z));save();if(typeof hud==='function')hud();dayUI()}
function dayUI(){const el=$('iday');if(!el||!DAY)return;el.dir=LANG==='en'?'ltr':'rtl';const pz=dayPrize();el.classList.add('on');el.classList.toggle('done',!!DAY.done);
 el.innerHTML='<div class="dh"><span>🗓️ '+tl('مهمة اليوم','Daily mission')+'</span><span>'+(DAY.done?'✅ '+tl('رجاع بكرا','Back tomorrow'):'+'+pz.g+' 🪙 +'+pz.c+' 💵')+(pz.s>1?' · 🔥'+pz.s:'')+'</span></div><div class="dt">'+dayText()+(DAY.n>1?' · '+DAY.p+'/'+DAY.n:'')+'</div>'+(DAY.done?'':'<i class="pb"><i style="width:'+(DAY.p/DAY.n*100)+'%"></i></i>');
 if(!WK||WK.w!==weekKey())weekLoad();
 const nd=WKG.filter(G=>WK.got[G.k]).length;
 el.innerHTML+='<div class="dh wk" onclick="WKO=!WKO;dayUI()" style="cursor:pointer"><span>📅 '+tl('مهمات الأسبوع','Weekly missions')+' · '+nd+'/'+WKG.length+'</span><span>'+(WKO?'▴':'▾ '+tl('افتح','Open'))+'</span></div>'+(!WKO?'':WKG.map(G=>{const p=WK.p[G.k]||0,ok=WK.got[G.k];
  return '<div class="wr'+(ok?' ok':'')+'"><span>'+(ok?'✅ ':'')+tl(G.t[0],G.t[1]).replace('%n',G.n)+'</span><span>'+(ok?'':p+'/'+G.n+' · ')+pzTxt(G.pz)+'</span></div>'}).join(''));
 const lg=loginDays();if(lg.can)el.innerHTML+='<button class="gift" onclick="loginClaim()">🎁 '+tl('افتح هدية اليوم','Open daily gift')+' '+lg.next+'/7 · '+pzTxt(loginPrize(lg.next))+'</button>';
 crawlFit()}
/* نص المقدمة المتحرّك لازم يخلص فوق الأزرار وبطاقة مهمة اليوم، مهما كان طولها */
function crawlFit(){const ib=document.querySelector('#intro .ibtns'),cr=document.querySelector('#intro .icrawl');if(!ib||!cr||$('intro').style.display==='none')return;const t=ib.getBoundingClientRect().top;if(t>0)cr.style.bottom=Math.max(0,innerHeight-t+10)+'px'}
addEventListener('resize',()=>setTimeout(crawlFit,400));
function save(){try{localStorage.setItem('mk_save',JSON.stringify({cash,gold,U,wr:WR,gv:GV,top:TOP,gems:typeof gems==='number'?gems:LG,kills:KILLS,earn:EARN,cur:mission,st:STARS,cb:CB,mel:MEL,ng:NGP,ngd:NGD}))}catch(e){}}
/* شرط كل مرحلة لتنفتح يلي بعدها (بدل معادلة الجواهر والمصاري والقتلى). MS = إحصاءات المهمة الحالية */
let MS={k:{},rush:0,snipFar:0,stealth:0,boss:0,t:0,minHp:1,won:false};
const GOALS=[{t:'دمّر القاعدة ولاقي الجوهرة 💎',n:1,v:()=>MS.won?1:0},
 {t:'اقتل 8 أعداء بالرشاش الصغير',n:8,v:()=>MS.k[1]||0},
 {t:'اقتل 2 مقتحمين بالشوتغن',n:2,v:()=>MS.rush},
 {t:'دمّر كل مخازن الذخيرة 🏕️',n:()=>Math.max(1,camps.length),v:()=>camps.filter(c=>c.down).length},
 {t:'اقتل الزعيم المدرّع ☠️',n:1,v:()=>MS.boss},
 {t:'اقتل 3 قنّاصين بالقنّاصة من أبعد من 25 متر',n:3,v:()=>MS.snipFar},
 {t:'اقتل 5 أعداء بالقنّاصة قبل ما يكتشفوك',n:5,v:()=>MS.stealth},
 {t:'خلّص المرحلة بأقل من 4 دقايق ⏱️',n:1,lim:240,v:()=>MS.won&&MS.t<240?1:0},
 {t:'اقتل الزعيم بدون ما تنزل صحتك تحت النص',n:1,v:()=>MS.boss&&MS.minHp>=.5?1:0},
 {t:'اقتل 12 عدو بالبندقية M4',n:12,v:()=>MS.k[3]||0},
 {t:'اقتل 5 أعداء بالقاذف 🚀',n:5,v:()=>MS.k[4]||0},
 {t:'اقتل 8 أعداء بالمسدس 🔫',n:8,v:()=>MS.k[0]||0},
 {t:'اقتل الزعيم وخلّص بأقل من 5 دقايق 👑',n:1,lim:300,v:()=>MS.won&&MS.boss&&MS.t<300?1:0},
 {t:'اطلع لسطح العمارة وجيب الجوهرة 🏢',n:12,v:()=>MS.won?12:(MS.floor||0)},
 {t:'ادعس 6 أعداء بالشاحنة 🚚',n:6,v:()=>MS.run||0},
 {t:'اسبح للرصيف ودمّر مخزن الذخيرة البحري 🏊',n:1,v:()=>MS.pier||0},
 {t:'دمّر مخازن الذخيرة البعيدة الأربعة 🚁',n:()=>Math.max(1,camps.length),v:()=>camps.filter(c=>c.down).length},
 {t:'أسقط الهليكوبترين ودمّر المخازن الأربعة ✈️',n:6,v:()=>Math.min(2,MS.ehk||0)+Math.min(4,camps.filter(c=>c.down).length)},
 {t:'دمّر كل الأبراج والمخازن 🛡️',n:()=>Math.max(1,turrets.length+camps.length),v:()=>turrets.filter(t=>t.down).length+camps.filter(c=>c.down).length},
 {t:'غرّق زوارق العدو التلاتة والبارجة 🚢',n:4,v:()=>Math.min(3,MS.ribk||0)+(MS.ship?1:0)}];
const goal=n=>GOALS[Math.min(n,GOALS.length)-1];
function reqRows(n){const g=goal(n),need=typeof g.n==='function'?g.n():g.n,have=Math.min(need,g.v());return[[have>=need,'🎯 '+g.t,have,need]]}
const reqOk=n=>reqRows(n).every(r=>r[0]);
const reqTxt=n=>reqRows(n).map(([o,t,h,w])=>(o?'✅ ':'❌ ')+t+(w>1?' ('+Math.min(h,w)+' من '+w+')':'')).join('\n');
const pkL=k=>typeof PK==='object'&&PK?PK[k]||0:0; /* قدرات الكروت (المرحلة 22+) */
const MAXHP=()=>100+20*U.hp+wearHp()+15*pkL('hp'),dmgM=()=>(1+.2*U.dmg)*(1+.12*pkL('dmg')),armM=()=>(1-.1*U.arm)*(1-wearArm())*(1-.08*pkL('arm'));
const UPS=[{k:'hp',n:'❤️ صحة أكتر',t:()=>'+20 صحة',c:l=>150*(l+1),max:5,cur:'cash'},
 {k:'dmg',n:'💥 طلقة أقوى',t:()=>'+20% ضرر',c:l=>200*(l+1),max:5,cur:'cash'},
 {k:'arm',n:'🛡️ درع',t:()=>'−10% من الضرر عليك',c:l=>150*(l+1),max:5,cur:'cash'},
 {k:'rof',n:'🔥 رمي أسرع',t:()=>tl('+6% سرعة رمي لكل الأسلحة','+6% fire rate, all guns'),c:l=>250*(l+1),max:5,cur:'cash'},
 {k:'acc',n:'🎯 دقة',t:()=>tl('−15% تشتّت الطلقات','−15% bullet spread'),c:l=>4*(l+1),max:3,cur:'gold'},
 {k:'spd',n:'👟 ركض أسرع',t:()=>tl('+5% سرعة المقاتل','+5% fighter speed'),c:l=>3*(l+1),max:3,cur:'gold'}];
let SHT='up';function renderShop(){const el=$('shop');
 const tabs='<div class="sbal"><span>'+ico('cash')+' '+cash+'</span><span>'+ico('coin')+' '+gold+'</span><span>'+ico('gem')+' '+gems+'</span></div><div class="tabs">'+[['up',tl('⬆️ ترقيات','⬆️ Upgrades')],['mel',tl('⚔️ قتال','⚔️ Melee')],['ward',tl('👕 الخزانة','👕 Wardrobe')],['vault',tl('💎 الجواهر','💎 Gems')]].map(([k,n])=>'<button data-tab="'+k+'"'+(SHT===k?' class="on"':'')+'>'+n+'</button>').join('')+'</div>';
 el.innerHTML=tabs+(SHT!=='up'?'':UPS.map(u=>{const l=U[u.k]||0,mx=l>=u.max,c=mx?0:u.c(l),have=u.cur==='cash'?cash:gold;
  return '<div class="it"><div>'+u.n+' <span class="lv">'+'★'.repeat(l)+'☆'.repeat(u.max-l)+'</span><small>'+u.t(l)+'</small></div><button data-k="'+u.k+'"'+(mx||have<c?' disabled':'')+'>'+(mx?'✔ الأقصى':c+' '+ico(u.cur==='cash'?'cash':'coin'))+'</button></div>'}).join(''));
 if(SHT==='mel')el.innerHTML+=Object.keys(MW).map(k=>{const w=MW[k],own=MEL.own.includes(k),on=MEL.eq===k,lock=!own&&w.lv&&TOP<w.lv;
   return '<div class="it"><div>'+tl(w.n[0],w.n[1])+'<small>'+tl(w.t[0],w.t[1])+'</small></div><button data-m="'+k+'"'+(on||lock||!own&&gold<w.c?' disabled':'')+'>'+(on?'✔ '+tl('معك','Equipped'):own?tl('خود','Equip'):lock?'🔒 '+tl('المرحلة ','Level ')+w.lv:w.c+' '+ico('coin'))+'</button></div>'}).join('');
 if(SHT==='ward')el.innerHTML+='<div class="grid">'+WARD.map(w=>{const own=WR.own.includes(w.id),on=WR.eq[w.slot]===w.id;
   return '<div class="tl'+(on?' on':'')+'"><div>'+w.n+(w.t?'<small>'+w.t+'</small>':'')+'</div><button data-w="'+w.id+'"'+(!own&&gold<w.c||on&&w.slot==='outfit'?' disabled':'')+'>'+(on?'✔':own?tl('البس','Wear'):w.c+' '+ico('coin'))+'</button></div>'}).join('')+'</div>';
 if(SHT==='vault')el.innerHTML+=GVI.map(v=>{const own=GV.own.includes(v.id),on=!!GV.eq[v.id];
   return '<div class="it"><div>'+v.n+'<small>'+v.t+'</small></div><button data-g="'+v.id+'"'+(!own&&gems<v.c?' disabled':'')+'>'+(on?'✔ مفعّل':own?'فعّل':v.c+' '+ico('gem'))+'</button></div>'}).join('');
 el.style.display=SHO?'block':'none';$('shopT').innerHTML=SHO?'⬆️ سكّر المتجر':'🛒 المتجر والخزانة · '+ico('cash')+' '+cash+' &nbsp;'+ico('coin')+' '+gold}
/* بشاشة الفوز والخسارة المتجر مسكّر ورا زر، وبيفتح بس لما تكبسه */
let SHO=false;function offerShop(open){SHO=!!open;$('shopT').style.display=open?'none':'block';renderShop()}
/* شرا/تفعيل/إلغاء من خزنة الجواهر */
function vaultClick(id){const v=GVI.find(x=>x.id===id);if(!v)return;
 if(!GV.own.includes(id)){if(gems<v.c)return;gems-=v.c;GV.own.push(id);GV.eq[id]=true;SND.gem();toast('💎 '+v.n)}else GV.eq[id]=!GV.eq[id];
 if(id==='g1'){const q=P.userData.guns[1];if(q)q.userData.real=null;fitGuns(P)}save();hud();renderShop()}
/* شرا/لبس/شلح من الخزانة */
function wardrobeClick(id){const w=WARD.find(x=>x.id===id);if(!w)return;
 if(!WR.own.includes(id)){if(gold<w.c)return;gold-=w.c;WR.own.push(id);WR.eq[w.slot]=id;SND.pick()}
 else if(WR.eq[w.slot]===id){if(w.slot!=='outfit')delete WR.eq[w.slot]}else WR.eq[w.slot]=id;
 hp=Math.min(hp,MAXHP());save();hud();renderShop()}
const cov=[]; /* السواتر: دائرة {x,z,r} أو مستطيل {x,z,hx,hz}، و low = ساتر منخفض */

/* أيقونات مرسومة بدل الرموز */
const ico=n=>'<svg class="ic" direction="ltr"><use href="#i-'+n+'"/></svg>',WIC=['pistol','rifle','launcher'],HC={};
function put(id,h){if(HC[id]!==h){HC[id]=h;$(id).innerHTML=h}}
/* كتابة عالـDOM بس إذا تغيرت القيمة: الكتابة كل فريم بتجبر المتصفح يعيد الحساب */
function txt(id,s){const el=$(id);if(el._src!==s){el._src=s;el.textContent=s}}
function sty(id,k,v){const st=$(id).style;if(st[k]!==v)st[k]=v}

/* ===== الصوت (مولّد بالكود) ===== */
let AC=null,master=null,noiseBuf=null,engine=null,muted=false;
function initAudio(){
 if(AC){if(AC.state==='suspended')AC.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 AC=new C();const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);
 master=AC.createGain();master.gain.value=muted?0:.7;master.connect(comp);
 noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 AC.resume();loadSamples();
 /* صدى الطخ: تأخير مع ارتداد وفلتر، أقوى بالجبال */
 {const d=AC.createDelay(1),fb=AC.createGain(),lp=AC.createBiquadFilter(),g=AC.createGain();d.delayTime.value=.33;fb.gain.value=.34;lp.type='lowpass';lp.frequency.value=1600;
  d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(g);g.connect(master);g.gain.value=echoAmt();window.ECHOIN=d;window.ECHOG=g}
 const wind=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();wind.buffer=noiseBuf;wind.loop=true;f.type='lowpass';f.frequency.value=320;g.gain.value=.05;wind.connect(f);f.connect(g);g.connect(master);wind.start();window.WINDG=g;
}
function noise(dur,vol,freq,type,end){if(!AC||vol<.005)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=noiseBuf;f.type=type||'lowpass';f.frequency.setValueAtTime(freq,t);if(end)f.frequency.exponentialRampToValueAtTime(end,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+dur)}
function tone(f1,f2,dur,vol,type,delay){if(!AC||vol<.005)return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';
 o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur)}
const near=p=>Math.max(0,1-dd(p,P.position)/34);
/* ===== أصوات حقيقية من ElevenLabs (مجلد sfx). لحد ما تتحمّل، أو إذا ما لقاها، بيضل الصوت المولّد بالكود ===== */
/* صوت كل سلاح: [العيّنة، العلو، السرعة، صدى، سرعة صوت التلقيم، تأخيره] */
const SHOTV=[['pistol',.75,1],['rifle',.5,1.28],['pistol',1,.68,0,1.15,330],['rifle',.68,.94],['launcher',1,1],['pistol',.95,.58,1,1.35,520],['pistol',1,.48,1,1.2,700]];
const SFX={},SFXN=['pistol','rifle','launcher','explosion','wall','flesh','hurt','death_player','death_enemy','step','chute','land','coins','reload','chop','treefall','rubble','gate','win','lose','gem','plane','forest','dig','alert','armor','hooves','neigh','impact','rain','thunder','night','upgrade','chest','record','eng_truck','eng_tank','eng_heli','eng_jet','eng_boat','eng_train','gate_smash','brake','cannon','missile','foe_alert','foe_hurt','foe_charge','p_jump','p_throw','pin','whizz','ricochet','shells','v_spot1','v_spot2','v_cover1','v_cover2','v_coming1','v_coming2','v_down','v_run','e_spot1','e_spot2','e_cover1','e_cover2','e_coming1','e_coming2','e_down','e_run'];
function loadSamples(){if(!AC||loadSamples.done)return;loadSamples.done=1;
 for(const k of SFXN)fetch('sfx/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).then(buf=>{SFX[k]=buf;if(k==='forest')startForest();if(engine&&!engine.real&&(k==='plane'||k==='eng_'+engine.kind)){const v=engine.g.gain.value,kd=engine.kind;engineStart(kd);engineVol(v)}}).catch(()=>{})}
/* جو الغابة بيلف طول اللعبة بدل صوت الريح المولّد */
function startForest(){if(!AC||startForest.on)return;startForest.on=1;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX.forest;s.loop=true;s.loopStart=.035;s.loopEnd=.035+12;g.gain.value=THEMES[curTh].amb;window.FORG=g;s.connect(g);g.connect(master);s.start(0,.035);if(window.WINDG)WINDG.gain.value=.012}
const echoAmt=()=>{try{const t=themeOf(mission);return t==='mountain'?.5:t==='desert'?.18:.26}catch(e){return .25}};
function playE(k,vol,rate){const b=SFX[k];if(!AC||!b||!window.ECHOIN)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate||1;g.gain.value=vol;s.connect(g);g.connect(ECHOIN);s.start()}
function play(k,vol,rate){const b=SFX[k];if(!AC||!b)return false;if(vol<.01)return true;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate||1;g.gain.value=vol;s.connect(g);g.connect(master);s.start();return true}
const SND={
 shot(i,v){if(i===2){noise(.4,.8*v,1800,'lowpass',100);tone(120,35,.35,.7*v)}else if(i===1){noise(.11,.45*v,4200,'lowpass',500);tone(180,60,.08,.3*v,'square')}else{noise(.18,.55*v,3000,'lowpass',300);tone(220,50,.12,.4*v,'triangle')}},
 wall(v){noise(.07,.25*v,2500,'bandpass');tone(900,300,.06,.1*v,'triangle')},
 flesh(v){noise(.09,.3*v,600)},
 hurt(){tone(240,90,.2,.35,'sawtooth')},
 hitm(){tone(2400,2100,.035,.05,'square')},
 kill(){tone(1300,1700,.07,.16,'square');tone(2100,2100,.12,.12,'sine',.06)},
 pick(){tone(660,880,.1,.25);tone(990,1320,.14,.25,'sine',.09)},
 boom(){noise(1.8,1,900,'lowpass',60);tone(90,25,1.4,.9)},
 chute(){noise(.7,.5,400,'bandpass',1500)},
 wind(){noise(.7,.16,500,'bandpass',900)},
 land(){noise(.25,.5,300);tone(90,40,.2,.4)},
 step(){noise(.06,.09,700)},
 bird(){const f=rnd(2200,3600);for(let i=0;i<3;i++)tone(f,f*rnd(1.1,1.35),.08,.05,'sine',i*.13)},
 dig(){noise(.16,.5,900,'lowpass',200);tone(1400,500,.07,.15,'triangle')},
 chop(){noise(.1,.5,1400,'bandpass');tone(190,80,.12,.45,'triangle')},
 rubble(){noise(.35,.45,700,'lowpass',200)},
 fall(){noise(1.2,.4,500,'bandpass',150);tone(130,50,1,.25,'sawtooth')},
 tick(){tone(1500,1500,.05,.18,'square')},
 beep(f){tone(f,f,.07,.16)},
 uv(){tone(300,900,.25,.18,'sine')},
 unlock(){tone(900,700,.06,.3,'square');tone(500,900,.1,.3,'square',.15)},
 gem(){[784,988,1175,1568,1976].forEach((f,i)=>tone(f,f,.5,.2,'sine',i*.12))},
 win(){[523,659,784,1047].forEach((f,i)=>tone(f,f,.25,.25,'triangle',i*.14))},
 lose(){[392,330,262,196].forEach((f,i)=>tone(f,f*.97,.35,.25,'triangle',i*.22))}
};
{const S=Object.assign({},SND),v6=()=>rnd(.94,1.06);
 Object.assign(SND,{
  shot:(i,v,w)=>{const t=w==null?null:SHOTV[w];if(!t)return play(['pistol','rifle','launcher'][i],v*[.75,.65,1][i],v6())||S.shot(i,v);
   const r=t[2]*v6(),ok=play(t[0],v*t[1],r);if(!ok)return S.shot(i,v);playE(t[0],v*t[1]*.5,r);if(t[3])play(t[0],v*t[1]*.22,t[2]*.55); /* صدى للقنّاصة */
   if(t[4])setTimeout(()=>play('reload',.32*v,t[4]),t[5]); /* تلقيم: ضخّة الشوتغن ومزلاج القنّاصة */},
  wall:v=>{if(Math.random()<.3)play('ricochet',v*.38,rnd(.85,1.2));return play('wall',v*.45,rnd(.9,1.12))||S.wall(v)},
  flesh:v=>play('flesh',v*.8,v6())||S.flesh(v),
  hurt:()=>play('hurt',.85,rnd(.9,1.1))||S.hurt(),
  pick:()=>play('coins',.55,v6())||S.pick(),
  reload:()=>play('reload',.7)||S.unlock(),
  boom:()=>play('explosion',1,v6())||S.boom(),
  chute:()=>play('chute',.8)||S.chute(),
  land:()=>play('land',.9)||S.land(),
  step:()=>play('step',.3,rnd(.85,1.15))||S.step(),
  chop:()=>play('chop',.9,v6())||S.chop(),
  rubble:()=>play('rubble',.8)||S.rubble(),
  dig:()=>play('dig',.85,rnd(.92,1.08))||S.dig(),
  fall:()=>play('treefall',.9)||S.fall(),
  unlock:()=>play('reload',.6)||S.unlock(),
  gate:()=>play('gate',.85),
  gem:()=>play('gem',.8)||S.gem(),
  win:()=>play('win',.8)||S.win(),
  lose:()=>play('lose',.8)||S.lose(),
  /* صوت الموت: صرخة للمقاتل، وصرخة للعدو حسب بعده عنك */
  die:g=>g===P?play('death_player',1):play('death_enemy',.9*near(g.position),rnd(.88,1.12))})}
function engineStart(kind){engineStop();if(!AC)return;kind=kind||'plane';const B=SFX['eng_'+kind];
 /* كل مركبة إلها صوت محرّك حقيقي (شاحنة، دبابة، هليكوبتر، طيارة، قارب، قطار)، وإذا لسا ما تحمّل بنستعمل صوت الطيارة */
 if(B){const g=AC.createGain(),s=AC.createBufferSource();g.gain.value=.001;g.connect(master);s.buffer=B;s.loop=true;s.loopStart=.02;s.loopEnd=B.duration-.02;s.connect(g);s.start(0,Math.random()*(B.duration-.1));engine={g,src:[s],kind,real:1};return}
 if(SFX.plane){const g=AC.createGain(),s=AC.createBufferSource();g.gain.value=.001;g.connect(master);s.buffer=SFX.plane;s.loop=true;s.loopStart=.035;s.loopEnd=.035+6;s.connect(g);s.start(0,.035);engine={g,src:[s],kind,real:kind==='plane'};return} /* محرك الطيارة الحقيقي */const g=AC.createGain(),f=AC.createBiquadFilter(),src=[];g.gain.value=.001;f.type='lowpass';f.frequency.value=420;f.connect(g);g.connect(master);
 [55,58,110.7].forEach(h=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start();src.push(o)});
 const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;n.connect(f);n.start();src.push(n);engine={g,src,kind}}
/* r = سرعة دوران المحرك: كل ما سرعت المركبة بيعلى صوت المحرك */
function engineVol(v,r){if(!engine)return;engine.g.gain.setTargetAtTime(Math.max(.001,v),AC.currentTime,.1);if(r&&engine.src[0].playbackRate)engine.src[0].playbackRate.setTargetAtTime(clamp(r,.5,2),AC.currentTime,.15)}
function engineStop(){if(engine){engine.src.forEach(s=>s.stop());engine.g.disconnect();engine=null}}

/* ===== المشهد ===== */
const scene=new THREE.Scene();scene.background=new THREE.Color(0xa9c6d4);scene.fog=new THREE.Fog(0xa9c6d4,60,135);
const cam=new THREE.PerspectiveCamera(55,1,.1,300);
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
/* ألوان سينمائية (ظلال مايلة للأزرق وضو دافي): تدريج ألوان جوّا الشيدر (ما في مرور إضافي، فما بتتقل عالموبايل): إشباع أكتر، منحنى تباين ناعم، وكتف ناعم للأضواء القوية لحتى النار والانفجارات ما تحترق أبيض */
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
 'vec3 CustomToneMapping( vec3 color ) { vec3 c=color*toneMappingExposure; float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,1.24),0.); vec3 o=max(c-.78,0.); c=min(c,.78)+o/(1.+o*1.6); c=clamp(c,0.,1.); c=mix(c,c*c*(3.-2.*c),.3); float L2=dot(c,vec3(.2126,.7152,.0722)); c+=vec3(-.028,.004,.042)*(1.-smoothstep(0.,.5,L2))+vec3(.04,.012,-.035)*smoothstep(.45,1.,L2); c*=vec3(1.015,1.,.975); return clamp(c,0.,1.); }');
if(localStorage.getItem('mk_grade')!=='0'){R.toneMapping=THREE.CustomToneMapping;R.toneMappingExposure=1.05;const v=document.createElement('div');v.id='vig';document.body.appendChild(v)}$('wrap').appendChild(R.domElement);
/* دقة متكيّفة: منبلش بدقة معقولة، وإذا الفريمات بطيئة منخفّض الدقة، وإذا في مجال منرجّعها.
   على الموبايل الدقة ×3 بتكلّف 9 أضعاف البكسلات وما بينفرق كتير على شاشة صغيرة، فسقفها 1.5 */
const COARSE=matchMedia('(pointer:coarse)').matches,Q={max:Math.min(devicePixelRatio||1,COARSE?1.5:2),min:.75,pr:0,ft:16.7,t:0,prev:0,up:0,ok:0,locked:false,shadowOff:false,slow:0};
Q.pr=Q.cap=Q.max;R.setPixelRatio(Q.pr);
/* إعداد الجودة من الإعدادات: تلقائية (متكيّفة) أو منخفضة للموبايلات الضعيفة أو عالية */
let QM=localStorage.getItem('mk_q')||'auto';
/* متوسط زمن الفريم كل ثانيتين */
function shOff(){Q.shadowOff=true;sun.castShadow=false;R.shadowMap.enabled=false;scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)})}
function quality(ms){if(ms>250||document.hidden)return;Q.t+=ms;Q.n=(Q.n||0)+1;if(Q.t<2000)return;Q.ft=Q.t/Q.n;Q.t=Q.n=0;
 /* إذا نزّلنا الدقة وما تحسن شي، يعني الجهاز مقفول على 30 فريم أو البطء مش من الرسم: منرجّعها ومنوقف */
 if(Q.prev){const was=Q.prev;Q.prev=0;if(Q.ft>was.ft*.92){Q.locked=true;setPR(was.pr);return}}
 /* الدقة مقفولة لأنو تنزيلها ما فاد (البطء من المعالج مش من الشاشة)، بس اللعبة لسّا بطيئة: الظلال بتكلّف رسمة تانية لكل شي، فمنطفيها */
 if(Q.locked&&QM==='auto'&&!Q.shadowOff){if(Q.ft>30){if(++Q.slow>=2)shOff()}else Q.slow=0}
 if(Q.ft>21&&!Q.locked){Q.ok=0;
  /* إذا رفعنا الدقة وبطّأت، هاد سقف هالجهاز */
  if(Q.up){Q.cap=Q.pr-.25;Q.up=0}
  if(Q.pr>Q.min){Q.prev={ft:Q.ft,pr:Q.pr};setPR(Math.max(Q.min,Q.pr-.25))}
  else if(!Q.shadowOff&&Q.ft>28)shOff()}
 else{Q.up=0;if(Q.ft<18&&Q.pr<Q.cap&&++Q.ok>=3){Q.ok=0;Q.up=1;setPR(Math.min(Q.cap,Q.pr+.25))}}}
function setPR(v){Q.pr=v;R.setPixelRatio(v);R.setSize(innerWidth,innerHeight)}
function rs(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,350));rs();
const hemi=new THREE.HemisphereLight(0xdbeaff,0x3d4a2a,.75);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d0,.85);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
/* عالموبايل منحدّث خريطة الظل كل فريمين: الظل بيتأخر فريم واحد بس ما بينلاحظ */
R.shadowMap.autoUpdate=false;let FR=0;
Object.assign(sun.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:90});sun.shadow.bias=-.001;scene.add(sun,sun.target);
function setShadow(on){if(R.shadowMap.enabled===on)return;sun.castShadow=on;R.shadowMap.enabled=on;R.shadowMap.needsUpdate=true;scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)})}
/* منخفضة: دقة أقل وبلا ظلال وشظايا أقل. عالية: أعلى دقة والظل دايماً. تلقائية: اللعبة بتقرّر حسب سرعة الجهاز */
function applyQ(){Q.prev=0;Q.up=0;Q.ok=0;
 if(QM==='low'){Q.locked=true;Q.shadowOff=true;setShadow(false);setPR(Math.min(devicePixelRatio||1,COARSE?.85:1))}
 else if(QM==='high'){Q.locked=true;Q.shadowOff=false;setShadow(true);Q.cap=Q.max;setPR(Q.max)}
 else{Q.locked=false;Q.shadowOff=false;setShadow(true);Q.cap=Q.max;setPR(Q.max)}}
if(QM!=='auto')applyQ();

function tex(size,paint,rx,ry){const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);return t}
function speckle(g,s,base,cols,n,a,b){g.fillStyle=base;g.fillRect(0,0,s,s);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(Math.random()*s,Math.random()*s,rnd(a,b),rnd(a,b),Math.random()*3,0,7);g.fill()}}
const T_ground=tex(512,(g,s)=>speckle(g,s,'#4c6233',['#5d7a3b','#3d522a','#6b7f45','#5a4c30','#445c2e'],2600,1,9),14,14);
const T_dirt=tex(256,(g,s)=>speckle(g,s,'#7a6440',['#8a744c','#655234','#94805a','#58482e'],900,1,6),3,16);
const T_conc=tex(256,(g,s)=>{speckle(g,s,'#8d8b82',['#9a988f','#7b796f','#a5a298','#6d6c63'],900,1,5);g.strokeStyle='#3f3e38';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();let x=Math.random()*s,y=Math.random()*s;g.moveTo(x,y);for(let j=0;j<5;j++){x+=rnd(-22,22);y+=rnd(4,22);g.lineTo(x,y)}g.stroke()}});
const T_wood=tex(128,(g,s)=>{g.fillStyle='#8a6436';g.fillRect(0,0,s,s);for(let i=0;i<90;i++){g.fillStyle=i%2?'#70502a':'#9c7644';g.fillRect(Math.random()*s,0,rnd(1,3),s)}g.strokeStyle='#4a331a';g.lineWidth=9;g.strokeRect(4,4,s-8,s-8);g.beginPath();g.moveTo(8,8);g.lineTo(s-8,s-8);g.stroke()});
const camo=(a,cols)=>tex(128,(g,s)=>speckle(g,s,a,cols,90,4,15));
const T_ally=camo('#566b3a',['#2f3d22','#7d8552','#5a4a2e']),T_foe=camo('#9a7c55',['#6e4f35','#b89a6e','#4e3b2b']);

const phong=(c,sh,sp)=>new THREE.MeshPhongMaterial({color:c,shininess:sh,specular:sp});
const M_steel=phong(0x6d757d,80,0x99a4ae),M_black=phong(0x1c1f22,40,0x555c63),M_grip=phong(0x3b2a1b,15,0x221a12),M_olive=phong(0x55612f,20,0x333a1c),M_gold=phong(0xe3b21f,90,0xfff0b0);
const MC={};const lam=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
const mt=t=>new THREE.MeshLambertMaterial({map:t});
const M_conc=mt(T_conc),M_wood=mt(T_wood),M_ally=mt(T_ally),M_foe=mt(T_foe);
const GC={};const geo=(k,f)=>GC[k]||(GC[k]=f());
function mesh(g,m,x,y,z,par){const o=new THREE.Mesh(g,typeof m==='number'?lam(m):m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;if(par)par.add(o);return o}
const bx=(w,h,d,m,x,y,z,p)=>mesh(geo('b'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d)),m,x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p,s)=>mesh(geo('c'+[a,b,h,s],()=>new THREE.CylinderGeometry(a,b,h,s||10)),m,x,y,z,p);
const sph=(r,m,x,y,z,p)=>mesh(geo('s'+r,()=>new THREE.SphereGeometry(r,12,10)),m,x,y,z,p);

/* ===== المقاتلون: ستايل مضلّع (Low-poly) حسب الصور المرجعية ===== */
const FL={};const fm=c=>FL[c]||(FL[c]=new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:6,specular:0x111111}));
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const ball=(r,c,x,y,z,p,d)=>mesh(geo('i'+[r,d||1],()=>new THREE.IcosahedronGeometry(r,d||1)),fm(c),x,y,z,p);
const fb3=(w,h,d,c,x,y,z,p)=>bx(w,h,d,fm(c),x,y,z,p);
const fc=(a,b,h,c,x,y,z,p,s)=>cyl(a,b,h,fm(c),x,y,z,p,s||8);
function limb(a,b,r1,r2,c,par){const v=new THREE.Vector3().subVectors(b,a),len=v.length(),o=mesh(geo('l'+[r1,r2,len],()=>new THREE.CylinderGeometry(r2,r1,len,7)),fm(c),0,0,0,par);o.position.copy(a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}
/* الأسلحة: 0 مسدس، 1 بندقية (M4 للمقاتل، AK للعدو)، 2 قاذف RPG */
/* ===== أسلحة حقيقية (Quaternius، رخصة CC0) بدل المكعبات. لحد ما يتحمّل كل ملف منضل عالمكعبات =====
   كل موديل بالملف طوله عـX والسبطانة لـ+X. منقلبه لـ+Z، ومنحط آخره (الأخمص) ومحور سبطانته بنقطة ثابتة لكل خانة،
   وبطول محدد، لحتى تضل مسكة الإيدين وضو الطلقة بمحلّهن. gf = وين المسكتين (نسبة من الطول، من الخلف) */
const GSLOT={0:{x:.2,y:.66,z:.6},1:{x:.11,y:.54,z:-.1}};
const GLEN=.62; /* البنادق الطويلة بحجم حقيقي نسبةً لإيد المقاتل، لحتى الإيد القدّامية توصل لمقدّمة البندقية */
const GSPEC={m4:{f:'m4',slot:1,L:1.68,gf:[.34,.63]},ak:{f:'rifle',slot:1,L:1.68,gf:[.29,.64]},awp:{f:'sniper',slot:1,L:2.0,gf:[.3,.58]},
 sawn:{f:'shotgun',slot:1,L:1.3,gf:[.15,.66]},rev:{f:'revolver',slot:0,L:.5,gf:[.12,.17]},
 smg:{f:'smg',slot:1,L:1.25,gf:[.64,.83]},sg:{f:'pump',slot:1,L:1.7,gf:[.3,.58]},snp:{f:'sniper2',slot:1,L:2.0,gf:[.33,.6]}};
const GUNM={};
function loadGuns(){for(const k in GSPEC){const sp=GSPEC[k];fetch('guns/'+sp.f+'.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const c=o.material.color.clone().convertLinearToSRGB();o.material=new THREE.MeshPhongMaterial({color:c,shininess:35,specular:0x2a2a2a});o.castShadow=true}});
  /* الطول ومحور السبطانة من نقاط الموديل نفسه: المحور = نص النقاط القريبة من فم السبطانة */
  m.updateMatrixWorld(true);const v=new THREE.Vector3(),P3=[];m.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)P3.push(v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).clone())}});
  let x0=1e9,x1=-1e9;for(const q of P3){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x)}const mz=P3.filter(q=>q.x>x1-(x1-x0)*.06);
  let y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(const q of mz){y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z)}
  const S=sp.L*(sp.slot===1?GLEN:1)/(x1-x0),ay=(y0+y1)/2,az=(z0+z1)/2,a=GSLOT[sp.slot],w=new THREE.Group();
  m.rotation.y=-Math.PI/2;m.scale.setScalar(S);m.position.set(a.x+az*S,a.y-ay*S,a.z-x0*S);w.add(m);GUNM[k]=w;swapGuns()},e=>console.warn('gun',k,e))).catch(e=>console.warn('gun',k,e))}}
/* أي موديل لكل خانة: اللاعب M4، الأعداء AK، المقتحم شوتغن، القنّاص قنّاصة، والمسدس للكل Revolver */
const gunKey=(g,i)=>i===0?'rev':i===1?(g===P?(W[wi].m||'m4'):g.userData.kind==='rush'?'sawn':g.userData.kind==='snip'?'awp':'ak'):null;
function fitGuns(g){const u=g&&g.userData;if(!u||!u.guns)return;for(const i of [0,1]){const k=gunKey(g,i),M=k&&GUNM[k],q=u.guns[i];if(!M||q.userData.real===k+(g===P&&k==='m4'&&GV.eq.g1?'G':''))continue;
  q.userData.real=k+(g===P&&k==='m4'&&GV.eq.g1?'G':'');q.userData.gf=GSPEC[k].gf;for(const c of [...q.children])q.remove(c);q.add(M.clone());if(g===P&&k==='m4'&&GV.eq.g1)q.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0xe8b923);if(o.material.emissive)o.material.emissive.setHex(0x3a2800)}}); /* الـ M4 الذهبية */
  if(u.sol)u.sol.grip[i]=gripOf(u,q,i)}}
function swapGuns(){for(const g of [P,...en.map(e=>e.g),...dead.map(d=>d.g)])fitGuns(g)}
function weapon(i,foe){const q=new THREE.Group(),K0=0x222426,K1=0x34373b,WOOD=0x8a4f25,OL=0x5b6236,OL2=0x474d2b;
 const tube=(a,b,len,c,x,y,z,s)=>{const o=fc(a,b,len,c,x,y,z,q,s);o.rotation.x=Math.PI/2;return o};
 if(i===0){const x=.2,y=.66,z=.74;fb3(.095,.11,.38,K1,x,y,z+.1,q);fb3(.085,.06,.32,K0,x,y-.08,z+.1,q);fb3(.085,.23,.12,K0,x,y-.15,z-.02,q).rotation.x=.25;tube(.025,.025,.06,K0,x,y,z+.31);fb3(.02,.035,.03,K0,x,y+.07,z+.26,q);fb3(.07,.035,.03,K0,x,y+.07,z-.06,q)}
 if(i===1&&!foe){const x=.11,y=.53;
  fb3(.12,.14,.5,K1,x,y,.5,q);fb3(.13,.13,.36,K0,x,y,.93,q);[.82,.92,1.02].forEach(z=>fb3(.15,.03,.04,K1,x,y+.05,z,q));
  tube(.028,.028,.4,K1,x,y+.01,1.31);tube(.045,.045,.1,K0,x,y+.01,1.53);fb3(.025,.15,.05,K0,x,y+.11,1.22,q).rotation.x=.2;
  fb3(.05,.04,.34,K0,x,y+.15,.5,q);[.36,.64].forEach(z=>fb3(.05,.08,.05,K0,x,y+.11,z,q));
  fb3(.07,.18,.12,K0,x,y-.15,.62,q).rotation.x=-.12;fb3(.07,.14,.11,K0,x,y-.28,.66,q).rotation.x=-.35;fb3(.07,.19,.09,K0,x,y-.14,.34,q).rotation.x=.35;
  tube(.04,.04,.28,K1,x,y,.13);fb3(.09,.17,.2,K0,x,y-.03,.0,q)}
 if(i===1&&foe){const x=.11,y=.53;
  fb3(.12,.13,.46,K1,x,y,.52,q);fb3(.11,.06,.34,K0,x,y+.09,.5,q);fb3(.13,.11,.34,WOOD,x,y-.01,.92,q);tube(.035,.035,.3,WOOD,x,y+.08,.9);
  tube(.024,.024,.44,K1,x,y+.02,1.3);tube(.018,.018,.34,K0,x,y+.09,1.2);fb3(.03,.15,.04,K0,x,y+.09,1.44,q);
  [[-.12,.64,.12],[-.25,.69,.36],[-.35,.78,.62]].forEach(a=>fb3(.075,.17,.14,K0,x,y+a[0],a[1],q).rotation.x=-a[2]);
  fb3(.07,.19,.09,WOOD,x,y-.14,.34,q).rotation.x=.35;fb3(.09,.13,.34,WOOD,x,y-.03,.13,q).rotation.x=-.16;fb3(.095,.18,.08,WOOD,x,y-.07,-.05,q).rotation.x=-.16}
 if(i===2){const x=.43,y=.8,MET=0x3f4a2c,DRAB=0x5b6236,BLK=0x1c1d1f,BRASS=0xc9a227,WD=0x8a5a2b,WD2=0x6a421d;
  /* RPG-7: أنبوب معدني زيتي، واقيين خشب بالنص، فتحة خلفية مفتوحة لبرّا، صاروخ PG-7 بالقدّام، مقبض زناد ومقبض قدّامي، ومنظار عالجنب */
  tube(.055,.055,1.0,MET,x,y,-.05);                                   /* الأنبوب */
  tube(.078,.078,.17,WD,x,y,.02);tube(.078,.078,.17,WD,x,y,.24);       /* واقيين الخشب */
  [-.07,.13,.33].forEach(z=>tube(.082,.082,.025,WD2,x,y,z));
  tube(.058,.07,.1,BLK,x,y,-.58);tube(.07,.115,.2,BLK,x,y,-.73);       /* الفتحة الخلفية (بوق) */
  tube(.118,.118,.02,BLK,x,y,-.835);
  tube(.03,.03,.16,BLK,x,y,.53);                                      /* رقبة الصاروخ */
  tube(.088,.07,.07,DRAB,x,y,.645);tube(.088,.088,.2,DRAB,x,y,.78);   /* جسم الرأس */
  tube(.09,.09,.02,BRASS,x,y,.7);
  tube(.026,.088,.3,DRAB,x,y,1.03);tube(.016,.022,.09,BLK,x,y,1.22);  /* المخروط والصاعق */
  fb3(.05,.2,.08,BLK,x,y-.14,-.33,q).rotation.x=.18;                  /* مقبض الزناد */
  {const t=mesh(geo('rpgtg',()=>new THREE.TorusGeometry(.045,.008,5,10)),fm(BLK),x,y-.085,-.27,q);t.rotation.y=Math.PI/2}
  fb3(.04,.03,.05,BLK,x,y-.07,-.33,q);
  fb3(.05,.19,.07,BLK,x,y-.135,.4,q).rotation.x=-.1;                  /* المقبض القدّامي */
  fb3(.05,.09,.16,BLK,x-.085,y+.06,-.02,q);tube(.026,.03,.2,BLK,x-.085,y+.13,-.02);   /* المنظار عالجنب */
  tube(.03,.03,.02,0x223a55,x-.085,y+.13,.085);
  fb3(.012,.05,.012,BLK,x,y+.085,.4,q);fb3(.03,.035,.012,BLK,x,y+.08,-.2,q)}       /* نقاط التصويب */
 return q}
function man(foe,wtype){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const dark=Math.random()<.5;
 const C=foe?{shirt:dark?0x38302c:0x58422f,pants:dark?0x403730:0x4d3c2e,vest:0x23211f,pouch:wtype===2||!dark?0x302d29:0x5e5136,strap:0x2a2622,skin:0xb87c55,glove:0x252423}
            :{shirt:0x242227,pants:0x3b4031,pocket:0x323729,vest:0x242227,pouch:0x242227,strap:0x171518,skin:0xd89c73,glove:0xd89c73};
 const boot=foe?0x242321:0x4a3826,boot2=foe?0x161514:0x2a1f15,sole=0x151413,fore=foe?C.skin:C.shirt;
 /* الرجلين: فخذ مستدق، ركبة صغيرة، ربلة بتدق لتحت، والبنطلون داخل برقبة البوط */
 const legs=[-.21,.21].map((x,i)=>{const s=i?1:-1,hip=new THREE.Group();hip.position.set(x,.95,0);body.add(hip);
  limb(V(0,.04,0),V(0,-.47,0),.165,.118,C.pants,hip);fb3(.07,.17,.16,C.pocket||C.pants,s*.15,-.22,.01,hip);
  const knee=new THREE.Group();knee.position.y=-.48;hip.add(knee);
  ball(.118,C.pants,0,0,0,knee);if(!foe)ball(.1,0x1b1d1f,0,0,.075,knee,0).scale.set(1.05,1.15,.6);
  limb(V(0,0,.01),V(0,-.13,0),.112,.124,C.pants,knee);limb(V(0,-.13,0),V(0,-.2,0),.124,.108,C.pants,knee);
  fc(.112,.106,.2,boot,0,-.27,0,knee,9);fc(.119,.119,.035,boot2,0,-.175,0,knee,9);
  const ankle=new THREE.Group();ankle.position.y=-.37;knee.add(ankle);
  fc(.105,.11,.1,boot,0,.005,-.005,ankle,9);fb3(.19,.085,.22,boot,0,-.035,.06,ankle);
  ball(.1,boot,0,-.045,.165,ankle).scale.set(.98,.55,1.05);fb3(.07,.015,.17,boot2,0,.012,.1,ankle).rotation.x=-.42;
  fb3(.215,.035,.4,sole,0,-.082,.075,ankle);fb3(.2,.025,.11,sole,0,-.06,-.07,ankle);return{hip,knee,ankle}});
 /* حافظة المسدس على الفخذ */
 if(foe){fb3(.1,.24,.16,0x222220,.19,-.26,.03,legs[1].hip);fc(.155,.155,.05,0x222220,0,-.2,0,legs[1].hip)}
 const up=new THREE.Group();up.position.y=.95;body.add(up);
 fc(.31,.3,.22,C.pants,0,-.01,0,up).scale.z=.75;fc(.33,.33,.1,C.strap,0,.1,0,up).scale.z=.76;fb3(.13,.085,.04,foe?0x6a6a60:0xf0bd2a,0,.1,.26,up);
 fc(.41,.31,.62,C.shirt,0,.45,0,up).scale.z=.68;
 if(foe){
 fb3(.58,.4,.52,C.vest,0,.4,0,up);
 [-.2,0,.2].forEach(x=>{fb3(.17,.2,.11,C.pouch,x,.31,.3,up);fb3(.175,.06,.125,C.strap,x,.42,.305,up)});
 [-.2,.2].forEach(x=>{fb3(.11,.3,.07,C.vest,x,.68,.25,up).rotation.x=-.22;fb3(.11,.07,.4,C.vest,x,.79,0,up)});
 fb3(.28,.11,.05,C.pouch,0,.55,.285,up);if(!foe)fb3(.09,.2,.09,0x232422,.27,.62,.24,up);
 fb3(.46,.5,.22,C.pouch,0,.45,-.36,up);fb3(.36,.2,.08,C.strap,0,.34,-.49,up);[-.31,.31].forEach(x=>fb3(.13,.24,.2,C.pouch,x,.28,-.3,up));
 }else{
 /* جاكيت جلد مفتوح على تيشيرت أبيض، ياقة وسحّاب وجيوب وسلسال دهب */
 fb3(.2,.56,.1,0xe9e6df,0,.47,.225,up).rotation.x=.11;
 [-1,1].forEach(s=>{fb3(.025,.56,.03,0xb9bec4,s*.112,.47,.275,up).rotation.x=.11;
  fb3(.1,.27,.035,0x343138,s*.17,.62,.285,up).rotation.set(-.05,0,-s*.42);fb3(.15,.07,.2,0x343138,s*.16,.79,.07,up).rotation.z=-s*.25;
  fb3(.14,.022,.03,0xb9bec4,s*.2,.3,.225,up).rotation.z=s*.35;fb3(.2,.06,.4,0x343138,s*.27,.75,-.02,up).rotation.z=-s*.28});
 for(let i=-4;i<=4;i++)ball(.022,0xf0bd2a,i*.021,.54+Math.abs(i)*.04,.31+Math.abs(i)*.002,up,0);ball(.075,0xf0bd2a,0,.47,.31,up,0).scale.z=.45;
 fc(.335,.33,.07,0x171518,0,.17,0,up).scale.z=.76}
 /* الرأس: كبير ومضلّع */
 fc(.11,.12,.14,foe?C.skin:0x1e1f22,0,.8,0,up);
 const face=(y,z)=>{[-.095,.095].forEach(x=>{const s=Math.sign(x);fb3(.085,.05,.02,0xf3eee6,x,y,z,up);fb3(.042,.048,.02,0x2a170c,x-s*.008,y,z+.008,up);fb3(.13,.032,.035,0x1d130d,x,y+.055,z+.008,up).rotation.z=s*.24})};
 if(foe){ball(.285,0x201e1d,0,1.07,-.01,up);fb3(.36,.13,.07,C.skin,0,1.09,.245,up);face(1.083,.283);
  fc(.03,.045,.09,0x2a2725,0,1.0,.27,up,5);fc(.22,.36,.2,0x2b2826,0,.8,.02,up,7);fc(.001,.17,.24,0x2b2826,0,.69,.24,up,4).rotation.set(Math.PI,0,0);
  fc(.275,.296,.1,0xa93a32,0,1.21,-.01,up,10);ball(.065,0x932f29,.2,1.19,-.22,up,0);[[.24,-.1],[.17,-.35]].forEach((a,i)=>fb3(.075,.27,.025,i?0x932f29:0xa93a32,a[0],1.04,-.28,up).rotation.z=a[1]+.25)}
 else{/* لثام: قماش أسود ملفوف على الراس والوجه، وفتحة للعيون بس */
  const MK=0x1e1f22,MK2=0x2c2e33;
  ball(.265,MK,0,1.05,0,up);fb3(.3,.16,.22,MK,0,.94,.1,up);fc(.025,.05,.1,MK,0,1.0,.27,up,5);
  fb3(.29,.095,.07,C.skin,0,1.07,.245,up);face(1.07,.283);
  /* طيات القماش: لفة فوق العيون، لفة عالتم، وعقدة لورا بطرفين نازلين */
  fc(.272,.272,.055,MK2,0,1.135,0,up,10);const low=fc(.262,.262,.06,MK2,0,.975,.02,up,10);low.rotation.x=.12;
  fb3(.3,.04,.05,MK2,0,.9,.205,up).rotation.x=-.2;
  ball(.075,MK2,0,1.08,-.27,up,0);[-1,1].forEach(s=>fb3(.085,.28,.025,MK2,s*.05,.93,-.285,up).rotation.z=s*.18)}
 /* الذراعان: ثلاث وضعيات حسب السلاح */
 const arms=new THREE.Group();arms.position.set(0,.68,.1);up.add(arms);const ag=new THREE.Group();ag.position.set(0,-.68,-.1);arms.add(ag);
 /* مقاتلنا يحمل السلاح بيده اليمنى: نعكس الذراعين والسلاح والأدوات */
 const hand=foe?1:-1;ag.scale.x=hand;
 const grp=par=>{const q=new THREE.Group();(par||ag).add(q);return q},hold=[grp(),grp(),grp()];
 const arm1=(s,e,h,par)=>{const m=e.clone().lerp(h,.28);ball(.16,C.shirt,s.x,s.y,s.z,par);limb(s,e,.14,.115,C.shirt,par);ball(.12,C.shirt,e.x,e.y,e.z,par);limb(e,m,.125,.115,C.shirt,par);limb(m,h,.095,foe?.07:.085,fore,par);limb(m.clone().lerp(h,.72),h,foe?.09:.075,foe?.09:.075,C.glove,par);ball(.1,C.glove,h.x,h.y,h.z,par)};
 arm1(V(.4,.68,0),V(.46,.36,.06),V(.15,.43,.36),hold[0]);arm1(V(-.4,.68,0),V(-.34,.36,.36),V(.05,.46,.82),hold[0]);
 arm1(V(.4,.68,0),V(.34,.52,.36),V(.2,.55,.71),hold[1]);arm1(V(-.4,.68,0),V(-.54,.34,0),V(-.54,.03,.08),hold[1]);
 arm1(V(.4,.68,0),V(.56,.38,.24),V(.43,.6,.45),hold[2]);arm1(V(-.4,.68,0),V(-.2,.4,.48),V(.37,.62,.7),hold[2]);
 const gun=grp(),guns=[0,1,2].map(i=>{const q=weapon(i,foe);gun.add(q);return q});
 const flash=new THREE.Mesh(geo('fl',()=>new THREE.SphereGeometry(.16,6,6)),new THREE.MeshBasicMaterial({color:0xffd35a}));flash.scale.z=2;flash.visible=false;ag.add(flash);
 g.userData={body,arms,up,ag,gun,guns,hold,w:-1,legs,flash,hand,ph:0,cr:0,ft:0,run:0,f:1,lat:0,last:null,step:false};arm(g,wtype===undefined?1:wtype);return g}
/* تبديل السلاح ووضعية الذراعين */
function arm(g,i){const u=g.userData;if(u.w===i)return;u.w=i;u.guns.forEach((q,k)=>q.visible=k===i);const h=[1,0,2][i];u.hold.forEach((q,k)=>q.visible=k===h);const f=[[.2,.66,1.17],[.11,.54,1.66],[.43,.8,1.5]][i];u.flash.position.set(f[0],f[1],f[2]);if(u.sol){u.flash.position.z-=.3;u.flash.position.y+=.05}if(u.gfo&&u.gfo[i])u.flash.position.add(u.gfo[i])}
/* حركة الركض: مرحلة ارتكاز (القدم على الأرض) ثم مرحلة أرجحة (القدم ترتفع للخلف وتتقدم) */
const mix=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
function gait(ph,r){const p=((ph%TAU)+TAU)%TAU,cut=Math.PI*.75,stance=p<cut;
 const flex=(.22+.58*r)*Math.cos(p)+.18*r;
 const knee=.12+.18*r+(stance?.35*r*Math.sin(p/cut*Math.PI):(.7+1.25*r)*Math.pow(Math.max(0,Math.sin((p-cut)/(TAU-cut)*Math.PI)),1.3));
 const hip=-flex,ankle=stance?-(hip+knee)*.85+Math.pow(p/cut,3)*.45*r:-(hip+knee)*.3+.15;
 return{hip,knee,ankle,stance,low:.95-.48*Math.cos(hip)-.47*Math.cos(hip+knee)}}
function anim(g,dt,crouch){const u=g.userData,p=g.position,l=u.last||(u.last={x:p.x,z:p.z});
 /* السرعة تُحسب من الحركة الفعلية، فلا يركض المقاتل في مكانه أمام الجدار */
 const dx=p.x-l.x,dz=p.z-l.z;l.x=p.x;l.z=p.z;let dist=Math.hypot(dx,dz);if(dist>1||(g===P&&typeof gliderOn==='function'&&(gliderOn()||boatOn())))dist=0; /* بالطيارة الشراعية أو بالزورق: مش عم يركض */
 const speed=dt>0?dist/dt:0,moving=speed>.4,k=Math.min(1,dt*10);
 u.run+=((moving?Math.min(1,speed/6.5):0)-u.run)*k;u.cr+=(((crouch||u.st===1)&&!moving&&u.st!==2?1:0)-u.cr)*Math.min(1,dt*12);
 /* وضعيات: st=1 جلوس، st=2 انبطاح، والقفز من ارتفاع الجسم */
 u.cw=(u.cw||0)+((u.st===1&&moving?1:0)-(u.cw||0))*Math.min(1,dt*10);u.pr=(u.pr||0)+((u.st===2||u.swim?1:0)-(u.pr||0))*Math.min(1,dt*7);u.air=(u.air||0)+((p.y>.05&&g===P&&!(typeof gliderOn==='function'&&(gliderOn()||boatOn()))?1:0)-(u.air||0))*Math.min(1,dt*14);u.hang=g===P&&typeof gliderOn==='function'&&gliderOn();
 /* f = مقدار الحركة للأمام، lat = مقدارها للجانب، بالنسبة لاتجاه الجسم */
 let f=1,lat=0;if(moving){const rel=Math.atan2(dx,dz)-g.rotation.y;f=Math.cos(rel);lat=Math.sin(rel);u.mrel=Math.atan2(lat,f)}
 u.spd=(u.spd||0)+(speed-(u.spd||0))*k; /* السرعة الحقيقية واتجاه المشي بالنسبة للجسم: للإجرين */
 u.f+=(f-u.f)*k;u.lat+=(lat-u.lat)*k;f=u.f;lat=u.lat;const side=Math.min(1,Math.abs(lat)),dir=f<-.3?-1:1,sag=Math.max(.12,Math.abs(f));
 const before=Math.floor(u.ph/Math.PI);if(moving)u.ph+=dir*dist*TAU/(1.7+2.1*u.run*(1-.55*side));u.step=moving&&Math.floor(u.ph/Math.PI)!==before;
 const r=u.run,w=Math.min(1,r*4),c=u.cr;let low=9,air=0;
 u.legs.forEach((leg,i)=>{const ph=u.ph+i*Math.PI,q=gait(ph,r),out=i?1:-1,
  cw=u.cw,pr=u.pr,ar=u.air,
  hip=mix(mix(q.hip*w*sag,i?-.1:-1.45,c)-.6*cw-.75*ar,q.hip*.3*w,pr),knee=mix(mix(q.knee*w*(1-.45*side),i?1.75:1.5,c)+1.0*cw+1.3*ar,q.knee*.35*w+.1,pr),ankle=mix(mix(q.ankle*w*sag,i?.2:-.05,c)-.4*cw-.5*ar,.5,pr),
  /* خطوة جانبية: تتباعد القدمان وتتقاربان دون أن تتقاطعا */
  spread=out*side*w*(1-c)*(.15-.16*Math.cos(ph)*Math.sign(lat)*out)+out*.09*(1-w)*(1-c); /* وقفة عريضة عند الثبات */
  leg.hip.rotation.x=hip;leg.hip.rotation.z=spread;leg.knee.rotation.x=knee;leg.ankle.rotation.x=ankle;leg.ankle.rotation.z=-spread;
  /* أخفض نقطة في الحذاء تحدد ارتفاع الجسم فوق الأرض */
  const t=hip+knee+ankle;low=Math.min(low,.95-Math.cos(spread)*(.48*Math.cos(hip)+.37*Math.cos(hip+knee))-.1*Math.cos(t)-Math.max(.27*Math.sin(t),-.11*Math.sin(t)))});
 air=Math.max(0,Math.sin(2*(u.ph-Math.PI*.75)))*.09*r*r*(1-side);
 u.body.position.y=mix(mix(u.sol?0:-low+air,-.45,c), /* حركات Mixamo فيها نزلة الحوض: النطّة القديمة بتعمل متل الأرنب */u.swim?-.05:u.sol?PRN.y:.3,u.pr);u.body.rotation.x=u.pr*Math.PI/2;u.body.position.z=-1.0*u.pr;
 u.up.rotation.x=mix(c*.28+r*.22*f+.3*u.cw,-.2,u.pr);u.up.rotation.y=Math.sin(u.ph)*.08*r*(1-side);u.up.rotation.z=-lat*r*.08;
 /* وضعية الخيّال عالحصان: الفخاد مفتوحة عجنبين الحصان والساقين نازلين */
 if(u.ride){u.legs.forEach((leg,i)=>{const out=i?1:-1;leg.hip.rotation.x=-1.05;leg.hip.rotation.z=out*.62;leg.knee.rotation.x=1.25;leg.ankle.rotation.x=-.2;leg.ankle.rotation.z=-out*.35});u.body.position.y=0;u.body.rotation.x=0;u.up.rotation.x=.12}
 /* رفع البندقية عند الاقتراب من حاجز حتى لا تخترقه */
 const sx=Math.sin(g.rotation.y),sz=Math.cos(g.rotation.y),tight=!(p.y>1)&&[.75,1.05,1.4,1.65].some(m=>cov.some(o=>!o.low&&inside(o,p.x+sx*m,p.z+sz*m,.05)));
 u.arms.rotation.x+=((u.st===2?(u.sol?PRN.arm:-1.05):tight?-1.35:0)-u.arms.rotation.x)*Math.min(1,dt*14);
 /* البندقية مائلة أمام الصدر أثناء الراحة، وموجهة للأمام أثناء إطلاق النار */
 u.hot=u.ft>0?1:Math.max(0,(u.hot||0)-dt);const ease=u.w===1&&!u.hot&&!tight&&u.gun.visible,q=Math.min(1,dt*(ease?6:30));
 u.arms.rotation.y+=((ease?-.6*u.hand:0)-u.arms.rotation.y)*q; /* الفوهة لجوّا (قدام الصدر) مش لبرّا، لتوصلها الإيد القدامية */{const pz=u.st===2&&u.sol?PRN.az:ease?.3:.1;u.arms.position.z+=(pz-u.arms.position.z)*q}
 u.ft-=dt;u.flash.visible=u.ft>0}
const P=man(false,0);P.position.set(0,0,22);scene.add(P);

/* ===== الأرض والغابة ===== */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(300,300),mt(T_ground));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
/* أرض حقيقية: ملمس طين وعشب من Poly Haven (brown_mud_leaves_01، CC0). لحد ما يتحمّل بتضل الأرض المرسومة */
afterCore(()=>new THREE.TextureLoader().load('ground.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(60,60);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}GMAP_F=t;if(curTh==='forest'){ground.material.map=t;ground.material.needsUpdate=true}},undefined,e=>console.warn('ground',e)));
/* الطريق للحصن: أوراق وإبر صنوبر يابسة (forest_leaves_04، CC0) */
afterCore(()=>new THREE.TextureLoader().load('path.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.4,12);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}RMAP_F=t;if(curTh==='forest'){road.material.map=t;road.material.needsUpdate=true}},undefined,e=>console.warn('path',e)));
/* خشب حقيقي للصناديق (rough_wood، CC0): الملمس مع إطار وصليب الصندوق فوقه */
{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=512;c.width=c.height=z;const g=c.getContext('2d');g.drawImage(im,0,0,z,z);
 g.globalCompositeOperation='multiply';g.fillStyle='#c9a274';g.fillRect(0,0,z,z);
 g.strokeStyle='#7a5a38';g.lineWidth=40;g.strokeRect(20,20,z-40,z-40);g.lineWidth=36;g.beginPath();g.moveTo(40,40);g.lineTo(z-40,z-40);g.stroke();
 g.globalCompositeOperation='source-over';g.strokeStyle='rgba(30,20,10,.55)';g.lineWidth=3;g.strokeRect(40,40,z-80,z-80);g.strokeRect(2,2,z-4,z-4);
 const t=new THREE.CanvasTexture(c);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}M_wood.map=t;M_wood.needsUpdate=true};im.onerror=()=>console.warn('wood');afterCore(()=>{im.src='wood.jpg'})}
/* حجر حقيقي للسور والحصن والقاعدة (stone_brick_wall_001، CC0). منعدّل إحداثيات الصورة حسب حجم كل حيط لحتى ما يتمطّ الحجر */
let T_stone=null,suvN=0;const SUVC=new Map();
function stoneUV(){if(!T_stone)return;scene.traverse(o=>{if(!o.isMesh||o.userData.suv||(o.material!==M_fort&&o.material!==M_conc&&o.material!==M_fortF))return;o.userData.suv=1;const p=o.geometry.parameters;if(!p||p.width===undefined)return;
 const W=p.width*o.scale.x,H=p.height*o.scale.y,D=p.depth*o.scale.z,k=[W,H,D].map(v=>v.toFixed(2)).join(),TS=2.2;let g=SUVC.get(k);
 if(!g){g=o.geometry.clone();const uv=g.attributes.uv,dm=[[D,H],[D,H],[W,D],[W,D],[W,H],[W,H]];for(let f=0;f<6;f++)for(let j=0;j<4;j++){const i=f*4+j;uv.setXY(i,uv.getX(i)*dm[f][0]/TS,uv.getY(i)*dm[f][1]/TS)}uv.needsUpdate=true;SUVC.set(k,g)}
 o.geometry=g})}
afterCore(()=>new THREE.TextureLoader().load('stone.jpg',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}T_stone=t;
 if(!THEMES[curTh].wall)for(const m of [M_fort,M_conc]){m.map=t;m.needsUpdate=true}stoneUV()},undefined,e=>console.warn('stone',e)));
/* صخور (rock_boulder_dry) وجذوع شجر (trident_maple_bark) حقيقية، CC0 */
let M_rock=null,M_bark=null;
function natureTex(){if(M_rock)for(const r of rocks)if(r.m.material!==M_rock)r.m.material=M_rock;
 if(M_bark)scene.traverse(o=>{if(o.isMesh&&o.geometry===trunkG&&o.material!==M_bark)o.material=M_bark})}
const ntex=(f,rx,ry,cb)=>new THREE.TextureLoader().load(f,t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}cb(new THREE.MeshLambertMaterial({map:t}));natureTex()},undefined,e=>console.warn(f,e));
afterCore(()=>{ntex('rock.jpg',1,1,m=>M_rock=m);ntex('bark.jpg',2,3,m=>M_bark=m)});
const road=new THREE.Mesh(new THREE.PlaneGeometry(7,60),mt(T_dirt));road.rotation.x=-Math.PI/2;road.position.set(0,.02,-2);road.receiveShadow=true;scene.add(road);
const DZ=30; /* خط الطيارة والإنزال: بعيد عن المعسكرات (±34،14) لحتى يلحق يستعمل القنّاص */
const free=(x,z,r)=>!(Math.abs(x)<14.5+r&&z<-16.5+r)&&Math.hypot(x,z-DZ)>r+4&&Math.hypot(x,z+30)>r+9&&Math.hypot(x,z+21)>r+7&&
 !cov.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+r:Math.abs(x-o.x)<o.hx+r&&Math.abs(z-o.z)<o.hz+r);
function rect(x,z,w,d,low){cov.push({x,z,hx:w/2,hz:d/2,low})}
rect(0,-30,9.2,9.2);const BASE_COV=cov[cov.length-1]; /* مبنى القاعدة */
const rocks=[];
/* جدران إسمنتية عالية */
function wall(x,z,w,d){const horiz=w>d,L=horiz?w:d,n=Math.round(L/1.6),s=L/n;
 for(let i=0;i<n;i++){const o=-L/2+s*(i+.5),h=rnd(2.2,2.7);bx(horiz?s:w,h,horiz?d:s,M_conc,x+(horiz?o:0),h/2,z+(horiz?0:o),scene);
  if(i%2===0)bx(.4,.25,.4,M_conc,x+(horiz?o:0)+rnd(-.2,.2),h+.1,z+(horiz?0:o),scene).rotation.y=Math.random()*3}
 rect(x,z,w,d,false)}
/* أكياس رمل منخفضة */
const bagG=new THREE.SphereGeometry(.5,10,8);
function bags(x,z,L,vert){for(let row=0;row<3;row++){const n=Math.floor(L/.85)-(row%2);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85;
 const m=mesh(bagG,row%2?0xa8946a:0x998660,x+(vert?0:o),.2+row*.3,z+(vert?o:0),scene);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
 rect(x,z,vert?.8:L,vert?L:.8,true)}
function woodBox(x,z){bx(1.7,1.7,1.7,M_wood,x,.85,z,scene);bx(1,1,1,M_wood,x+.15,2.2,z,scene).rotation.y=.5;rect(x,z,1.7,1.7,false)}
function container(x,z,c){bx(5.4,2.5,2.2,c,x,1.25,z,scene);for(let i=-6;i<=6;i++)[-1.13,1.13].forEach(s=>bx(.16,2.3,.08,c,x+i*.4,1.25,z+s,scene));rect(x,z,5.4,2.3,false)}
/* ===== جيب عسكري معطّل: جسم مبثوق من شكل جانبي (كبوت، قمرة، صندوق)، عجلات بإطارات وجنوط، تفاصيل ===== */
const camoTex=(()=>{const c=document.createElement('canvas'),z=256;c.width=c.height=z;const g=c.getContext('2d');g.fillStyle='#4e5636';g.fillRect(0,0,z,z);
 [['#3b4228',26],['#6a6a45',22],['#2e3020',14]].forEach(([col,n])=>{g.fillStyle=col;for(let i=0;i<n;i++){g.beginPath();const x=Math.random()*z,y=Math.random()*z;g.ellipse(x,y,12+Math.random()*26,8+Math.random()*16,Math.random()*3,0,7);g.fill()}});
 for(let i=0;i<1600;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,240,200':'0,0,0'},${Math.random()*.08})`;g.fillRect(Math.random()*z,Math.random()*z,2,2)}
 g.fillStyle='rgba(110,60,25,.35)';for(let i=0;i<40;i++)g.fillRect(Math.random()*z,z*.75+Math.random()*z*.25,3+Math.random()*8,2+Math.random()*5);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
const tireTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=32;const g=c.getContext('2d');g.fillStyle='#1b1b1b';g.fillRect(0,0,128,32);g.fillStyle='#0c0c0c';for(let x=0;x<128;x+=8){g.fillRect(x,0,4,14);g.fillRect(x+4,18,4,14)}
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(3,1);return t})();
const WRECKS=[];function wreck(x,z){const g=new THREE.Group(),_w=WRECKS.push(g),M=new THREE.MeshLambertMaterial({map:camoTex}),Md=new THREE.MeshLambertMaterial({color:0x2b2f22}),Mg=new THREE.MeshLambertMaterial({color:0x1a242a}),Mm=new THREE.MeshLambertMaterial({color:0x3a3a36});
 const add=(geo,m,px,py,pz,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(px||0,py||0,pz||0);(p||g).add(o);o.castShadow=true;return o};
 /* الشكل الجانبي: صندوق خلفي، قمرة، زجاج مايل، كبوت مايل لقدام */
 const sh=new THREE.Shape();sh.moveTo(-2.25,.45);sh.lineTo(2.3,.45);sh.lineTo(2.35,1.05);sh.lineTo(2.1,1.35);sh.lineTo(.55,1.45);sh.lineTo(.2,2.15);sh.lineTo(-.85,2.2);sh.lineTo(-.95,1.45);sh.lineTo(-2.25,1.45);sh.closePath();
 const bg=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1});bg.translate(0,0,-1);
 const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.22,uv.getY(i)*.22);add(bg,M);
 /* زجاج قدامي وجانبي */
 const ws=add(new THREE.BoxGeometry(.06,.58,1.7),Mg,.39,1.82,0);ws.rotation.z=-.5;
 [-1.03,1.03].forEach(sz=>add(new THREE.BoxGeometry(.85,.45,.04),Mg,-.38,1.82,sz));
 /* شبك قدامي وضوايات وصدام */
 add(new THREE.BoxGeometry(.08,.45,1.3),Md,2.37,.85,0);for(let i=-5;i<=5;i++)add(new THREE.BoxGeometry(.1,.4,.04),Mm,2.4,.85,i*.11);
 [-.78,.78].forEach(sz=>{add(new THREE.CylinderGeometry(.11,.11,.08,12),new THREE.MeshLambertMaterial({color:0xcfc9a8}),2.38,1.05,sz).rotation.z=Math.PI/2});
 add(new THREE.BoxGeometry(.22,.22,2.3),Md,2.5,.5,0);add(new THREE.BoxGeometry(.2,.2,2.2),Md,-2.35,.55,0);
 /* غطا قماش عالصندوق الخلفي (مفتوق) وإطار احتياط */
 const cv=add(new THREE.CylinderGeometry(1,1,1.25,12,1,false,0,Math.PI),new THREE.MeshLambertMaterial({color:0x5d5c41,side:THREE.DoubleSide}),-1.62,1.45,0);cv.rotation.x=Math.PI/2;cv.rotation.y=Math.PI/2;cv.scale.set(1,1,.6);
 const sp=add(new THREE.CylinderGeometry(.42,.42,.28,16),new THREE.MeshLambertMaterial({map:tireTex}),-2.42,1.05,0);sp.rotation.z=Math.PI/2;
 /* مرايات وهوائي */
 [-1.1,1.1].forEach(sz=>add(new THREE.BoxGeometry(.06,.22,.16),Md,.55,1.75,sz));add(new THREE.CylinderGeometry(.015,.015,1.6,4),Md,-1.9,2.2,.8);
 /* أربع عجلات: إطار بنقشة + جنط */
 const tg=new THREE.CylinderGeometry(.52,.52,.4,20),rg=new THREE.CylinderGeometry(.27,.27,.42,10),Mt=new THREE.MeshLambertMaterial({map:tireTex});
 [-1.45,1.45].forEach(a=>[-1.02,1.02].forEach(b=>{const t=add(tg,Mt,a,.52,b);t.rotation.x=Math.PI/2;const r=add(rg,Mm,a,.52,b*1.005);r.rotation.x=Math.PI/2}));
 /* معطّل: مايل شوي وفيه آثار رصاص */
 for(let i=0;i<9;i++){const h=add(new THREE.CircleGeometry(.05,6),new THREE.MeshBasicMaterial({color:0x111111}),rnd(-2,1.8),rnd(.7,1.35),1.06);}
 g.rotation.set(0,Math.random()<.5?0:Math.PI,.03);g.position.set(x,0,z);scene.add(g);rect(x,z,4.2,2.4,false)}
bags(0,15,4.2);bags(-9,18,3.5,true);bags(10,14,4.2);bags(-6,4,4.2);bags(7,-3,4.2);bags(-3,-12,3.5);bags(18,-15,3.5,true);bags(-17,-6,4.2);
wall(-14,10,6.4,.8);wall(15,4,.8,6.4);wall(-9,-12.5,6.4,.8);wall(10,-12,6.4,.8);wall(24,-8,6.4,.8);wall(-26,-20,.8,6.4);
/* بيت مهدّم */
wall(-24,6,8,.8);wall(-28.4,10,.8,6.4);wall(-19.8,12,.8,4.8);
woodBox(5,7);woodBox(-12,-3);woodBox(19,-23);woodBox(20,17);
container(22,8,0x7d3b2a);container(-20,-13,0x2e5568);wreck(8,23);wreck(-5,-5);
/* ===== مقر العدو المحصن: سور وأبراج وباب ===== */
const FH=3,GZ=-18,M_fort=mt(T_conc);
/* نسخة شفافة من حجر السور: بتنحط بس عالقطع يلي واقفة بين الكاميرا والمقاتل، والباقي بيضل صلب */
const M_fortF=M_fort.clone();M_fortF.transparent=true;M_fortF.opacity=.32;M_fortF.depthWrite=false;
const GHOSTM=new THREE.MeshBasicMaterial({color:0x7dffc8,transparent:true,opacity:.55,depthTest:false,depthWrite:false,skinning:true});
let FORTM=null;const _fray=new THREE.Ray(),_fv=new THREE.Vector3(),_ft=new THREE.Vector3();
function fortFade(){if(!FORTM){FORTM=[];scene.traverse(o=>{if(o.isMesh&&o.material===M_fort){o.updateMatrixWorld(true);FORTM.push({o,b:new THREE.Box3().setFromObject(o).expandByScalar(.1)})}})}
 if(M_fortF.map!==M_fort.map){M_fortF.map=M_fort.map;M_fortF.needsUpdate=true}
 const a=cam.position;_ft.set(P.position.x,P.position.y+1.1,P.position.z);const d=a.distanceTo(_ft);_fray.set(a,_ft.sub(a).normalize());
 let occ=false;for(const f of FORTM){if(f.o.material!==M_fort)f.o.material=M_fort;if(!occ&&f.o.parent&&f.o.visible&&_fray.intersectBox(f.b,_fv)&&a.distanceTo(_fv)<d-.4)occ=true}
 {const B=THB[curTh];if(!occ&&B&&B.occ)for(const bb of B.occ)if(_fray.intersectBox(bb,_fv)&&a.distanceTo(_fv)<d-.4){occ=true;break}} /* بنايات المدينة: خيال المقاتل بيبيّن من وراها */
 const S=P.userData.sol;if(S&&S.ghost)S.ghost.forEach(g=>g.visible=occ&&P.visible&&!P.userData.dying)}
const inFort=p=>Math.abs(p.x)<13&&p.z<GZ&&p.z>-43;
const FSEG=[];let FRUB=[]; /* قطع السور: الدبابة بتقدر تفتح فيها فتحات */
function fortWall(x,z,w,d){const horiz=w>d,L=horiz?w:d,n=Math.max(1,Math.round(L/2.6)),s=L/n;
 for(let i=0;i<n;i++){const o=-L/2+s*(i+.5),px=x+(horiz?o:0),pz=z+(horiz?0:o),ms=[bx(horiz?s-.04:w,FH,horiz?d:s-.04,M_fort,px,FH/2,pz,scene)];FSEG.push({ms,px,pz,s,horiz,o:null});
  [-.3,.3].forEach(k=>ms.push(bx(horiz?.5:.18,.45,horiz?.18:.5,M_fort,px+(horiz?k*s:(x<0?-.42:.42)),FH+.22,pz+(horiz?(z<-30?-.42:.42):k*s),scene)))}
 rect(x,z,w,d,false);const c=cov[cov.length-1];c.fort=1;for(const f of FSEG)if(!f.o)f.o=c;return c}
const inHole=(o,x,z)=>{const a=o.hx>o.hz?x:z;for(const h of o.holes)if(Math.abs(a-h.c)<h.w)return true;return false};
function fortBreach(p){if(typeof FV!=='undefined'&&FV.rg&&!FV.rg.open&&Math.hypot(p.x,p.z+43)<3.5){rgOpen();return true}let hit=false;for(const f of FSEG){if(f.broken||Math.hypot(p.x-f.px,p.z-f.pz)>2.4)continue;f.broken=hit=true;for(const m of f.ms)m.visible=false;(f.o.holes||(f.o.holes=[])).push({c:f.horiz?f.px:f.pz,w:f.s/2+.05});
  for(let k=0;k<7;k++){const r=bx(rnd(.4,.9),rnd(.25,.55),rnd(.4,.8),M_fort,f.px+rnd(-1.3,1.3),.2,f.pz+rnd(-1.1,1.1),scene);r.rotation.set(rnd(-.4,.4),rnd(0,3),rnd(-.4,.4));FRUB.push(r)}
  for(const e of en)if(e.wc===f.o&&e.hp>0&&Math.hypot(e.g.position.x-f.px,e.g.position.z-f.pz)<3.2){e.hp=0;e.lw=4}
  spark(f.px,1.5,f.pz,0x8d8b82,16,7,1.4,1.5);blast3d(f.px,1.4,f.pz,1.3)}
 if(hit){play('gate_smash',.9,.7);shakeT=Math.max(shakeT,.5);if(!MS.brw){MS.brw=1;toast(tl('💥 فتحت فتحة بالسور! ادخل منها','💥 You blew a hole in the wall! Go through'),3000)}}return hit}
function fortRepair(){for(const f of FSEG){f.broken=false;for(const m of f.ms)m.visible=true;if(f.o)f.o.holes=null}for(const r of FRUB)scene.remove(r);FRUB=[]}
const FW={l:fortWall(-7.75,GZ,10.5,1),r:fortWall(7.75,GZ,10.5,1),w:fortWall(-13,-30.5,1,24),e:fortWall(13,-30.5,1,24)};fortWall(0,-43,27,1);
for(const x of [-13,13])for(const z of [GZ,-43]){bx(2,4.4,2,M_fort,x,2.2,z,scene);bx(2.5,.3,2.5,0x3b4230,x,4.55,z,scene);rect(x,z,2,2,false)}
[-2.8,2.8].forEach(x=>{bx(.7,3.9,1.3,M_conc,x,1.95,GZ,scene);sph(.2,0xff5533,x,4.05,GZ,scene)});
const gate={open:false,c:{x:0,z:GZ,hx:2.5,hz:.45,low:false,fort:1,h:2.9},doors:[-1,1].map(s=>{const h=new THREE.Group();h.position.set(s*2.45,0,GZ);scene.add(h);
 bx(2.4,2.9,.28,M_wood,-s*1.22,1.45,0,h);[.55,1.5,2.45].forEach(y=>bx(2.4,.16,.36,0x33363a,-s*1.22,y,0,h));sph(.1,0xe8b923,-s*2.15,1.45,.22,h);return{h,s}})};
cov.push(gate.c);
function openGate(blown){if(gate.open)return;gate.open=true;if(state==='play')setTimeout(()=>hqSay('e_gate'),700);if(!blown)SND.gate();const i=cov.indexOf(gate.c);if(i>=0)cov.splice(i,1);
 for(const d of gate.doors){d.h.rotation.y=-d.s*1.75;d.h.visible=!blown}}
/* الباب بيتكسّر لقطع: ألواح خشب بأطوال مختلفة وقطع حديد، بتطير باتجاه الضربة وبتوقع وبتضل مرمية عالأرض */
const GWR=[];const GWG=new THREE.BoxGeometry(1,1,1);let GWM=null;
function gateWreck(dx,dz,pow){play('gate_smash',Math.max(.45,near({x:gate.c.x,y:0,z:gate.c.z})),rnd(.95,1.05));if(!GWM)GWM=[M_wood&&M_wood.isMaterial?M_wood:new THREE.MeshPhongMaterial({color:0x6b4a2a}),new THREE.MeshPhongMaterial({color:0x33363a,shininess:40})];
 const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const add=(mat,w,h,d,x,y,z,s)=>{const m=new THREE.Mesh(GWG,mat);m.rotation.order='YXZ';m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;scene.add(m);
  GWR.push({m,vx:dx*pow*rnd(.5,1.1)+s*rnd(.5,2.5)+rnd(-1,1),vz:dz*pow*rnd(.5,1.1)+rnd(-1,1),vy:rnd(2,5.5),ax:rnd(-9,9),ay:rnd(-6,6),az:rnd(-9,9),hh:Math.min(w,h,d)/2,rest:0,fx:Math.random()<.5?1:-1})};
 for(const s of [-1,1]){const hx=s*2.45;for(let i=0;i<5;i++){const x=hx-s*(i*.48+.24),cut=rnd(.7,2.2);add(GWM[0],.44,cut,.28,x,cut/2,GZ,s);add(GWM[0],.44,2.9-cut,.28,x,cut+(2.9-cut)/2,GZ,s)}
  for(const y of [.55,1.5,2.45]){const cut=rnd(.7,1.7);add(GWM[1],cut,.16,.36,hx-s*cut/2,y,GZ,s);add(GWM[1],2.4-cut,.16,.36,hx-s*(cut+(2.4-cut)/2),y,GZ,s)}}}
function gateWreckTick(dt){for(const o of GWR){const m=o.m;if(o.rest>=1)continue;
 if(!o.rest){o.vy-=20*dt;m.position.x+=o.vx*dt;m.position.y+=o.vy*dt;m.position.z+=o.vz*dt;m.rotation.x+=o.ax*dt;m.rotation.y+=o.ay*dt;m.rotation.z+=o.az*dt;
  if(m.position.y<=o.hh+.05&&o.vy<0){if(Math.abs(o.vy)>3){o.vy*=-.3;o.vx*=.55;o.vz*=.55;o.ax*=.5;o.az*=.5;m.position.y=o.hh+.05}else{o.rest=.01;const W=a=>Math.atan2(Math.sin(a),Math.cos(a));m.rotation.x=W(m.rotation.x);m.rotation.z=W(m.rotation.z);const pl=m.scale.y>m.scale.x,x=m.rotation.x;o.tx=pl?(x>=0?1:-1)*Math.PI/2:(Math.abs(x)<Math.PI/2?0:Math.sign(x)*Math.PI);o.tz=Math.abs(m.rotation.z)<Math.PI/2?0:Math.sign(m.rotation.z)*Math.PI}}}
 else{o.rest=Math.min(1,o.rest+dt*3);const k=Math.min(1,dt*10);m.position.x+=o.vx*dt*.3;m.position.z+=o.vz*dt*.3;m.rotation.x+=(o.tx-m.rotation.x)*k;m.rotation.z+=(o.tz-m.rotation.z)*k;
  const lie=m.scale.y>m.scale.x?Math.min(m.scale.z,m.scale.x)/2:Math.min(m.scale.y,m.scale.z)/2;m.position.y+=(lie+.01-m.position.y)*k}}}
function gateWreckClear(){for(const o of GWR)scene.remove(o.m);GWR.length=0}
function closeGate(){gateWreckClear();fortRepair();gate.open=false;if(!cov.includes(gate.c))cov.push(gate.c);for(const d of gate.doors){d.h.rotation.y=0;d.h.visible=true}}
/* صخور */
/* صخور طبيعية: كرة منبعجة بشكل عشوائي بدل شكل النرد */
const rockGs=[0,1,2].map(k=>{const g=new THREE.IcosahedronGeometry(1,3),pa=g.attributes.position,v=new THREE.Vector3(),seed=k*17.3,nr=[];
 const n=(x,y,z)=>Math.sin(x*2.1+seed)*Math.cos(y*2.7+seed*.5)+.5*Math.sin(z*3.3+x*1.7+seed)+.35*Math.cos(y*5.1+z*4.3)+.22*Math.sin(x*9.3+z*7.1+seed)*Math.cos(y*8.7)+.12*Math.sin(z*15.1-y*13.3+x*11.7);
 for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i);const d=1+.2*n(v.x,v.y,v.z);v.multiplyScalar(d);if(v.y<-.35)v.y=-.35+(v.y+.35)*.3;pa.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();
 /* الكرة مقسومة لمثلثات منفصلة فبتطلع الصخرة «مقصّصة»: منجمع نورمالات الرؤوس يلي بنفس المكان لتصير ناعمة */
 {const nm=g.attributes.normal,acc=new Map(),key=i=>Math.round(pa.getX(i)*1e4)+','+Math.round(pa.getY(i)*1e4)+','+Math.round(pa.getZ(i)*1e4);
  for(let i=0;i<pa.count;i++){const k=key(i),a=acc.get(k)||[0,0,0];a[0]+=nm.getX(i);a[1]+=nm.getY(i);a[2]+=nm.getZ(i);acc.set(k,a)}
  for(let i=0;i<pa.count;i++){const a=acc.get(key(i)),l=Math.hypot(a[0],a[1],a[2])||1;nm.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}nm.needsUpdate=true}
 return g});
const rockG=rockGs[0];
function rock(x,z,s){const m=mesh(rockGs[Math.floor(Math.random()*3)],0x75756c,x,s*.55,z,scene);m.scale.set(s*1.15,s,s);m.rotation.y=Math.random()*3;const c={x,z,r:s*1.12};cov.push(c);rocks.push({m,c,x,z,s})}
for(let i=0,n=0;n<12&&i<500;i++){const x=rnd(-40,40),z=rnd(-40,35),s=rnd(.9,1.7);if(free(x,z,s+1.2)){rock(x,z,s);n++}}
for(let i=0,n=0;n<16&&i<800;i++){const a=rnd(0,TAU),d=rnd(48,76),x=Math.sin(a)*d,z=Math.cos(a)*d,s=rnd(1,2.2);if(free(x,z,s+1.2)){rock(x,z,s);n++}}
/* أشجار */
const trees=[],leafG=new THREE.IcosahedronGeometry(1,1),pineG=new THREE.ConeGeometry(1,1,9),trunkG=new THREE.CylinderGeometry(.24,.38,1,8),greens=[0x2f5a28,0x3d6b2c,0x264a26,0x4a7331];
/* ===== شجر صنوبر: أغصان من صور إبر مرسومة بالكود (شفافة) حول الجذع، بطبقات ===== */
const needleTex=(()=>{const c=document.createElement('canvas'),z=256;c.width=c.height=z;const g=c.getContext('2d');g.lineCap='round';
 const cols=['#1f3d1c','#2a4f23','#33602a','#264720','#3d6b2f','#18331a'];
 for(let b=0;b<3;b++){const y0=z*(.3+b*.2),ang=(b-1)*.12;g.strokeStyle='#3b2a1a';g.lineWidth=3;g.beginPath();g.moveTo(4,y0);g.lineTo(z-10,y0+Math.sin(ang)*z);g.stroke();
  for(let i=0;i<260;i++){const t=Math.random(),x=4+t*(z-14),y=y0+Math.sin(ang)*t*z,L=(10+Math.random()*16)*(1-t*.45),sd=Math.random()<.5?-1:1,a=sd*(.5+Math.random()*.8)+.25;
   g.strokeStyle=cols[Math.floor(Math.random()*cols.length)];g.lineWidth=1.3+Math.random()*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L*.6,y+Math.sin(a)*L);g.stroke()}}
 const t=new THREE.CanvasTexture(c);return t})();
const leafTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');g.fillStyle='#24401f';g.fillRect(0,0,z,z);
 for(let i=0;i<900;i++){g.fillStyle=['#2f5a28','#1d3a1b','#3e6c30','#28492300'][i%4]||'#2f5a28';g.fillRect(Math.random()*z,Math.random()*z,2+Math.random()*3,1+Math.random()*2)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t})();
/* دمج كروت الأغصان بجسم واحد لكل شجرة لتخفيف الحمل */
function pineCards(h){const P=[],N=[],U=[],I=[];let base=0;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),nv=new THREE.Vector3(),nm=new THREE.Matrix3();
 const quad=[[0,-.5],[1,-.5],[1,.5],[0,.5]],uv=[[0,0],[1,0],[1,1],[0,1]];
 const y0=1.5,top=h+1.6,tiers=Math.round(7+h*.6);
 for(let k=0;k<tiers;k++){const f=k/(tiers-1),y=y0+(top-y0)*f,r=Math.max(.35,(1-f)*1.9+.25),n=Math.max(4,Math.round(8-f*4)),off=Math.random()*6;
  for(let j=0;j<n;j++){const ay=off+j/n*Math.PI*2+rnd(-.2,.2),droop=-.35-f*.15+rnd(-.1,.1),w=r*rnd(.9,1.15),hh=Math.max(.5,r*.75);
   for(const roll of [0,Math.PI/2]){e.set(roll,ay,droop,'YZX');q.setFromEuler(e);m.compose(v.set(0,y,0),q,new THREE.Vector3(w,hh,1));nm.getNormalMatrix(m);
    quad.forEach(([qx,qy],i)=>{v.set(qx,qy,0).applyMatrix4(m);P.push(v.x,v.y,v.z);nv.set(0,0,1).applyMatrix3(nm).normalize();N.push(nv.x,nv.y,nv.z);U.push(uv[i][0],uv[i][1])});
    I.push(base,base+1,base+2,base,base+2,base+3);base+=4}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeBoundingSphere();return g}
const needleCols=[0xffffff,0xe6f0dc,0xd4e3c8,0xf0f4e0];
function tree(x,z){const g=new THREE.Group(),h=rnd(3.9,5.6),tint=needleCols[Math.floor(Math.random()*4)];
 const mat=new THREE.MeshLambertMaterial({map:needleTex,color:tint,alphaTest:.2,side:THREE.DoubleSide,transparent:true});
 const t=mesh(trunkG,0x59422a,0,(h+.4)/2,0,g);t.scale.y=h+.4;
 /* قلب غامق جوا الأغصان لحتى ما تبين الشجرة فاضية */
 const core=mesh(pineG,new THREE.MeshLambertMaterial({map:leafTex,color:0x9fb08a,transparent:true}),0,(1.5+h+1.6)/2+.2,0,g);core.scale.set(1.15,h+.4,1.15);
 const cards=new THREE.Mesh(pineCards(h),mat);g.add(cards);
 g.rotation.y=Math.random()*6.3;g.position.set(x,0,z);scene.add(g);const c={x,z,r:.55};cov.push(c);
 const tr={x,z,mat,g,c,mats:[mat,core.material]};trees.push(tr)}
for(let i=0,n=0;n<38&&i<900;i++){const x=rnd(-43,43),z=rnd(-43,43);if(Math.abs(x)>5&&free(x,z,2)){tree(x,z);n++}}
/* الحلقة البرّانية (بعد التوسيع): شجر وصخور كمان */
for(let i=0,n=0;n<46&&i<2000;i++){const a=rnd(0,TAU),d=rnd(47,77),x=Math.sin(a)*d,z=Math.cos(a)*d;if(free(x,z,2)&&trees.every(t=>Math.hypot(t.x-x,t.z-z)>4)){tree(x,z);n++}}
/* نباتات وغابة محيطة (نسخ متكررة لتخفيف الحمل) */
const dum=new THREE.Object3D();
function scatter(g,color,n,place){const m=new THREE.InstancedMesh(g,lam(color),n);for(let i=0;i<n;i++){dum.rotation.set(0,Math.random()*6.3,0);place(dum);dum.updateMatrix();m.setMatrixAt(i,dum.matrix)}m.frustumCulled=false;scene.add(m);return m}
/* ===== عشب حقيقي: خصل من أوراق مرسومة (3 كروت متصالبة) بتتمايل مع الهوا، وشجيرات من كروت أوراق بدل الكرات الملساء ===== */
const ENV_T={v:{value:0}};
const grassTex=(()=>{const c=document.createElement('canvas'),W=128,H=128;c.width=W;c.height=H;const g=c.getContext('2d');
 for(let i=0;i<34;i++){const x0=8+Math.random()*(W-16),h=H*(.45+Math.random()*.55),lean=(Math.random()-.5)*36,w=2+Math.random()*3.5,gr=g.createLinearGradient(0,H,0,H-h);
  const k=.8+Math.random()*.2;gr.addColorStop(0,'rgb('+(150*k|0)+','+(165*k|0)+','+(110*k|0)+')');gr.addColorStop(1,'rgb('+(255*k|0)+','+(255*k|0)+','+(215*k|0)+')');g.fillStyle=gr;
  g.beginPath();g.moveTo(x0-w,H);g.quadraticCurveTo(x0-w*.3+lean*.4,H-h*.55,x0+lean,H-h);g.quadraticCurveTo(x0+w*.3+lean*.4,H-h*.55,x0+w,H);g.closePath();g.fill()}
 const t=new THREE.CanvasTexture(c);return t})();
function tuftGeo(){const P=[],U=[],N=[],I=[];let b=0;for(let k=0;k<3;k++){const a=k*Math.PI/3,cx=Math.cos(a)*.5,cz=Math.sin(a)*.5;
  [[-cx,0,-cz,0,0],[cx,0,cz,1,0],[cx,1,cz,1,1],[-cx,1,-cz,0,1]].forEach(([x,y,z,u,v])=>{P.push(x,y,z);U.push(u,v);N.push(0,1,0)});I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
/* الهوا: الطرف الفوقاني بيتمايل، كل خصلة بطورها */
function windMat(m,amp){m.onBeforeCompile=sh=>{sh.uniforms.uT=ENV_T.v;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>',
 '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.37+instanceMatrix[3].z*.23;\n#else\nfloat ph=0.;\n#endif\nfloat sw=(sin(uT*1.7+ph)+.45*sin(uT*3.1+ph*1.9))*'+amp.toFixed(3)+'*position.y;transformed.x+=sw;transformed.z+=sw*.6;')};return m}
/* الشجيرات: كروت أوراق بكل الاتجاهات، والنورمال لبرّا متل الكرة لحتى الضو يجي ناعم */
const bushTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<220;i++){const a=Math.random()*6.3,r=Math.sqrt(Math.random())*z*.44,x=z/2+Math.cos(a)*r,y=z/2+Math.sin(a)*r,L=5+Math.random()*8,k=.5+Math.random()*.5*(1-r/(z*.5))+.15;
  g.fillStyle='rgb('+(150*k|0)+','+(205*k|0)+','+(120*k|0)+')';g.save();g.translate(x,y);g.rotate(Math.random()*6.3);g.beginPath();g.ellipse(0,0,L,L*.45,0,0,6.3);g.fill();g.restore()}
 return new THREE.CanvasTexture(c)})();
function bushGeo(){const P=[],U=[],N=[],I=[];let b=0;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();
 for(let k=0;k<16;k++){const th=Math.random()*6.3,ph=Math.acos(rnd(-.2,1)),cx=Math.sin(ph)*Math.cos(th)*.55,cy=Math.cos(ph)*.5+.45,cz=Math.sin(ph)*Math.sin(th)*.55,s=rnd(.75,1.05);
  e.set(rnd(0,3.14),rnd(0,6.28),rnd(0,3.14));q.setFromEuler(e);m.compose(v.set(cx,cy,cz),q,sc.set(s,s,s));
  [[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].forEach(([x,y,u,w])=>{v.set(x,y,0).applyMatrix4(m);P.push(v.x,v.y,v.z);U.push(u,w);const n=v.clone().sub(new THREE.Vector3(0,.35,0)).normalize();N.push(n.x,n.y,n.z)});
  I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const GRASS=scatter(tuftGeo(),0x6f9140,4600,o=>{let x,z;do{x=rnd(-82,82);z=rnd(-82,82)}while(Math.abs(x)<3.8||x*x+z*z>82*82);o.position.set(x,0,z);const s=rnd(.45,1);o.scale.set(s*.75,s*.6,s*.75)});
const BUSH=scatter(bushGeo(),0x35602a,380,o=>{let x,z;do{x=rnd(-78,78);z=rnd(-78,78)}while(Math.abs(x)<4.5||x*x+z*z>78*78||!free(x,z,.5));const s=rnd(.55,1.15);o.position.set(x,-.08,z);o.scale.set(s,s*rnd(.7,.95),s)});
BUSH.material=windMat(new THREE.MeshLambertMaterial({color:0x6f9a55,map:bushTex,alphaTest:.5,side:THREE.DoubleSide}),.035);
{const c=new THREE.Color();for(let i=0;i<BUSH.count;i++){const k=rnd(.75,1.1);c.setRGB(k*rnd(.9,1.08),k,k*rnd(.8,1));BUSH.setColorAt(i,c)}BUSH.instanceColor.needsUpdate=true}
const edge=o=>{const a=rnd(0,TAU),d=rnd(85,128);return[Math.sin(a)*d,Math.cos(a)*d]};
const scatterT=(g,c,n,pl)=>{const m=scatter(g,c,n,pl);m.material=new THREE.MeshLambertMaterial({map:leafTex,color:c===0x244a24?0x9fb890:0xbfd0b0});return m};
/* غابة الأطراف: صور صنوبر مرسومة على كرتين متصالبين (خفيفة كتير) بدل المخاريط الملساء */
const pineImpTex=(()=>{const W=128,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#4a3526';g.fillRect(W/2-4,H*.78,8,H*.22);
 const T=11;for(let k=0;k<T;k++){const f=k/(T-1),y=H*.84-f*H*.8,w=(1-f)*W*.46+6,cols=['#1b3519','#22401f','#2a4a24','#173016'];
  for(let j=0;j<40;j++){const sd=Math.random()<.5?-1:1,x0=W/2+sd*Math.random()*4,L=w*(.5+Math.random()*.55),a=sd*(.12+Math.random()*.35);
   g.strokeStyle=cols[j%4];g.lineWidth=2+Math.random()*2.5;g.beginPath();g.moveTo(x0,y-6);g.lineTo(x0+sd*L,y+L*a*sd+Math.random()*6);g.stroke()}
  g.fillStyle='rgba(120,160,90,.35)';for(let j=0;j<14;j++){const sd=Math.random()<.5?-1:1;g.fillRect(W/2+sd*Math.random()*w*.8,y-4+Math.random()*6,3,2)}}
 return new THREE.CanvasTexture(c)})();
function crossGeo(){const P=[],U=[],N=[],I=[];let b=0;for(const a of [0,Math.PI/2]){const cx=Math.cos(a)*.5,cz=Math.sin(a)*.5,nx=-Math.sin(a),nz=Math.cos(a);
  [[-cx,0,-cz,0,0],[cx,0,cz,1,0],[cx,1,cz,1,1],[-cx,1,-cz,0,1]].forEach(([x,y,z,u,v])=>{P.push(x,y,z);U.push(u,v);N.push(nx*.4,.6,nz*.4)});I.push(b,b+1,b+2,b,b+2,b+3);b+=4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const EDGE=[0,1].map(k=>{const m=scatter(crossGeo(),0x2f5a28,520,o=>{const[x,z]=edge(o),h=rnd(7,13)*(k?1.15:1);o.position.set(x,0,z);o.scale.set(h*.5,h,h*.5)});
 m.material=new THREE.MeshLambertMaterial({map:pineImpTex,color:k?0xc8d8b8:0xe6f0d8,alphaTest:.4,side:THREE.DoubleSide});
 const c=new THREE.Color();for(let i=0;i<m.count;i++){const v=rnd(.75,1.1);c.setRGB(v*rnd(.9,1.05),v,v*rnd(.85,1));m.setColorAt(i,c)}m.instanceColor.needsUpdate=true;return m});
GRASS.material=windMat(new THREE.MeshLambertMaterial({color:0x6f9140,map:grassTex,alphaTest:.45,side:THREE.DoubleSide}),.09);GRASS.userData.n=2600;
{const c=new THREE.Color();for(let i=0;i<GRASS.count;i++){const k=rnd(.78,1.12);c.setRGB(k*rnd(.92,1.05),k,k*rnd(.85,1));GRASS.setColorAt(i,c)}GRASS.instanceColor.needsUpdate=true}

/* ===== المناطق: كل مرحلة بمكان (غابة، قلعة الساحل، الجبال، المدينة، المستعمرة) ===== */
const TT={};
function ttex(k,rx,ry){const key=k+'|'+rx+'|'+ry;if(TT[key])return TT[key];const t=new THREE.TextureLoader().load('t/'+k+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);try{t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy())}catch(e){}return TT[key]=t}
let GMAP_F=null,RMAP_F=null,curTh='forest';
const THEMES={
 forest:{n:'الغابة',sky:0xa9c6d4,fog:[60,135],hemi:[0xdbeaff,0x3d4a2a,.75],sun:[0xfff0d0,.85],trees:1,grass:0x6f9140,bush:1,edge:1,amb:.45},
 coast:{n:'قلعة الساحل',sky:0xb4dbef,fog:[70,175],hemi:[0xeef7ff,0x8f7d58,.82],sun:[0xfff3dc,.95],g:['sand',75],gc:[1.65,1.58,1.45],r:['sand',1.4,12],rc:[1.2,1.08,.92],wall:'sandstone',rock:[1.15,1.05,.9],grass:0xb7a660,grassN:.3,amb:0},
 mountain:{n:'الجبال',sky:0xbccbd8,fog:[70,230],hemi:[0xe6eeff,0x4a4a40,.8],sun:[0xffffff,.82],g:['rockground',55],r:['rockground',1.4,12],wall:'rockface',trees:1,grass:0x7d8c58,grassN:.6,bush:1,edge:1,amb:.25},
 city:{n:'المدينة',sky:0xb5babf,fog:[55,170],hemi:[0xe2e6ec,0x55534e,.82],sun:[0xfff1e0,.78],g:['gravelconc',45],r:['tiles',1.4,12],rock:[.9,.9,.9],amb:0},
 tower:{n:'العمارة المهجورة',sky:0x9aa3ab,fog:[40,175],hemi:[0xe2e6ec,0x55534e,.85],sun:[0xfff1e0,.8],wall:'gravelconc',amb:0},
 colony:{n:'المستعمرة',sky:0xe3bf96,fog:[55,185],hemi:[0xffe6c8,0x7a4a2a,.82],sun:[0xffd8a6,.95],g:['mud',55],gc:[1.05,.94,.86],r:['sand',1.4,12],wall:'redwall',rock:[1.25,.85,.7],amb:0}};
const THORDER=['forest','coast','mountain','city','colony'];
/* المرحلة 100: سطح القمر (سما سودا، نجوم، الأرض بالسما، جاذبية خفيفة) */
THEMES.moon={n:LANG==='en'?'The Moon':'القمر',sky:0x03040a,fog:[110,300],hemi:[0xd6defa,0x3a3a42,.78],sun:[0xffffff,1.05],g:['moon',7],gc:[1.05,1.05,1.08],r:['moon',1.4,12],rc:[.78,.78,.82],wall:'gravelconc',rock:[.8,.8,.84],amb:0};
const themeOf=m=>m<=LV.length?(LV[m-1].th||'forest'):'moon'; /* بعد المية: المعركة عالقمر بتتعاد */
/* مكان فاضي لقطعة ديكور: مو عالطريق، مو بالمواقع، مو بالقلعة */
const okAt=(x,z,r)=>free(x,z,r)&&Math.abs(x)>4.6+r&&CAMP_SPOTS.every(([a,b])=>Math.hypot(x-a,z-b)>7.5+r)&&Math.hypot(x-14,z+5)>3;
function findAt(r,ax,az,tries){for(let i=0;i<(tries||200);i++){const x=rnd(-ax,ax),z=rnd(-az,az*.85);if(okAt(x,z,r))return[x,z]}return null}
/* دمج أجسام بجسم واحد (أخف عالموبايل) */
function mergeG(list,colors){let n=0;const L=list.map(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count;return g});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=colors?new Float32Array(n*3):null;let o=0;
 for(const g of L){const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);if(C&&g.attributes.color)C.set(g.attributes.color.array,o*3);o+=c}
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));r.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)r.setAttribute('color',new THREE.BufferAttribute(C,3));r.computeBoundingSphere();return r}
const xf=(g,x,y,z,rx,ry,rz,sx,sy,sz)=>{const m=new THREE.Matrix4().compose(new THREE.Vector3(x||0,y||0,z||0),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new THREE.Vector3(sx||1,sy||sx||1,sz||sx||1));g.applyMatrix4(m);return g};
/* جبال/جروف: مخاريط معرّجة، ورؤوسها ثلج إذا بدنا */
function peaks(list,texk,snow,tint,round){const gs=[];const ct=new THREE.Color(tint||0xffffff),cs=new THREE.Color(0xf4f7fb),cc=new THREE.Color();
 for(const [x,z,r,h,seg] of list){let g=new THREE.ConeGeometry(r,h,Math.max(28,(seg||0)*2),14,true);const p=g.attributes.position,ox=rnd(-.25,.25)*r,oz=rnd(-.25,.25)*r,ph=rnd(0,6);
  for(let i=0;i<p.count;i++){const y=p.getY(i),f=(y+h/2)/h,a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.3*Math.sin(a*2+ph)+.18*Math.sin(a*5+ph*2+f*3)+.09*Math.sin(a*11+f*7)+rnd(-.07,.07),sh=1-.35*Math.sin(f*Math.PI)*Math.sin(a*3+ph),pr=round?Math.min(2.2,(1-Math.pow(Math.max(0,Math.min(1,f)),1.7))/Math.max(.03,1-f)):1+.25*Math.sin(f*Math.PI)*(.5+.5*Math.sin(a*4+ph)); /* الصخور الكبيرة: راس مدوّر بدل هرم */
   p.setX(i,p.getX(i)*k*sh*pr+ox*f*f);p.setZ(i,p.getZ(i)*k*sh*pr+oz*f*f);p.setY(i,y+(f>.99?rnd(-.05,0)*h:rnd(-.05,.05)*h*(1-f)))}
  g=g.toNonIndexed();g.computeVertexNormals();const q=g.attributes.position,col=new Float32Array(q.count*3);
  /* نورمالات ناعمة (بلا وجوه مقصّصة) */
  {const nm=g.attributes.normal,acc=new Map(),key=i=>Math.round(q.getX(i)*100)+','+Math.round(q.getY(i)*100)+','+Math.round(q.getZ(i)*100);
   for(let i=0;i<q.count;i++){const kk=key(i),v=acc.get(kk)||[0,0,0];v[0]+=nm.getX(i);v[1]+=nm.getY(i);v[2]+=nm.getZ(i);acc.set(kk,v)}
   for(let i=0;i<q.count;i++){const v=acc.get(key(i)),l=Math.hypot(v[0],v[1],v[2])||1;nm.setXYZ(i,v[0]/l,v[1]/l,v[2]/l)}}
  for(let i=0;i<q.count;i++){const f=(q.getY(i)+h/2)/h,s=snow&&f>.6+.08*Math.sin(q.getX(i)*.3+q.getZ(i)*.2);if(s)cs.toArray(col,i*3);else{cc.copy(ct).multiplyScalar(.72+.38*Math.min(1,f*1.3));cc.toArray(col,i*3)}}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));xf(g,x,h/2-.5,z);gs.push(g)}
 const m=new THREE.Mesh(mergeG(gs,true),new THREE.MeshLambertMaterial({map:ttex(texk,5,3),vertexColors:true}));m.receiveShadow=true;return m}
const ring=(n,r0,r1,f)=>{const out=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(-.12,.12),d=rnd(r0,r1);const p=[Math.sin(a)*d,Math.cos(a)*d];if(!f||f(p))out.push(p)}return out};
const addCov=(B,c)=>{cov.push(c);B.cv.push(c);return c};

/* صخور كبيرة صلبة بين مكان المعركة والأطراف: بتتخبّى وراها وبتلف حواليها */
function outcrops(B,n,texk,tint,bad){const g=B.g,list=[],got=[];
 for(let i=0,k=0;k<n&&i<600;i++){const a=rnd(0,TAU),d=rnd(48,76),x=Math.sin(a)*d,z=Math.cos(a)*d,r=rnd(3,6.5);
  if(bad&&bad(x,z)||CAMP_SPOTS.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<r+8)||Math.hypot(x,z-DZ)<r+6||got.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r+3.5))continue;
  got.push({x,z,r});list.push([x,z,r,rnd(3.5,8),10]);k++}
 if(list.length)g.add(peaks(list,texk,false,tint,true));for(const o of got)addCov(B,{x:o.x,z:o.z,r:o.r*1.05})}
const BUILD={
forest(B){const g=B.g;outcrops(B,12,'rockface',0xb9b6aa)},
/* ---------- قلعة الساحل: بحر، نخل، رمل، قارب، منارة، جروف ---------- */
coast(B){const g=B.g;outcrops(B,10,'cliff',0xe8dcc0,(x,z)=>x>40||z>40);
 const seaT=tex(256,(c,s)=>{c.fillStyle='#2a6a88';c.fillRect(0,0,s,s);for(let i=0;i<500;i++){c.fillStyle=['#3b84a3','#246080','#4c97b3','#1f5672'][i%4];c.fillRect(Math.random()*s,Math.random()*s,8+Math.random()*30,1+Math.random()*2)}
  for(let i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(Math.random()*.35)+')';c.fillRect(Math.random()*s,Math.random()*s,2+Math.random()*10,1)}},30,30);
 const seaM=new THREE.MeshPhongMaterial({map:seaT,color:0xcfe6ee,shininess:90,specular:0x6b8fa3,transparent:true,opacity:.95});
 const s1=new THREE.Mesh(new THREE.PlaneGeometry(220,420),seaM);s1.rotation.x=-Math.PI/2;s1.position.set(55+110,.09,0);g.add(s1);
 const s2=new THREE.Mesh(new THREE.PlaneGeometry(280,220),seaM);s2.rotation.x=-Math.PI/2;s2.position.set(55-140,.09,55+110);g.add(s2);
 const foamM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false});
 const f1=new THREE.Mesh(new THREE.PlaneGeometry(1.6,170),foamM);f1.rotation.x=-Math.PI/2;f1.position.set(55.3,.1,-30);g.add(f1);
 const f2=new THREE.Mesh(new THREE.PlaneGeometry(170,1.6),foamM);f2.rotation.x=-Math.PI/2;f2.position.set(-30,.1,55.3);g.add(f2);
 const wet=new THREE.Mesh(new THREE.PlaneGeometry(6,170),new THREE.MeshBasicMaterial({color:0x5a4a32,transparent:true,opacity:.22,depthWrite:false}));wet.rotation.x=-Math.PI/2;wet.position.set(52.5,.05,-30);g.add(wet);
 /* نخل: جذع منحني + سعف من صورة مرسومة */
 const frT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.strokeStyle='#5b4a26';x.lineWidth=3;x.beginPath();x.moveTo(0,32);x.quadraticCurveTo(128,26,254,36);x.stroke();
  for(let i=4;i<250;i+=5){const t=i/256,L=26*(1-Math.abs(t-.45)*1.3);for(const sd of [-1,1]){x.strokeStyle=['#3f6b22','#4f7d2a','#355c1d','#5c8a33'][i%4];x.lineWidth=3;x.beginPath();x.moveTo(i,31+t*4);x.lineTo(i+10,31+t*4+sd*L);x.stroke()}}
  const t=new THREE.CanvasTexture(c);return t})();
 const tr=[],fr=[];let tx=0,ty=0;for(let i=0;i<8;i++){const r0=.2-i*.012,gg=new THREE.CylinderGeometry(r0-.012,r0,.95,7);xf(gg,tx,ty+.45,0,0,0,-.05*i);tr.push(gg);tx+=.05*i*.95;ty+=.93}
 for(let k=0;k<9;k++){const pg=new THREE.PlaneGeometry(3.3,.85);pg.translate(1.65,0,0);xf(pg,0,0,0,0,0,-.35-rnd(0,.35));xf(pg,tx,ty,0,0,k/9*Math.PI*2+rnd(-.2,.2),0);xf(pg,0,0,0,(k%2)*.4,0,0);fr.push(pg)}
 const trunkGeo=mergeG(tr),frGeo=mergeG(fr);
 const spots=[];for(let i=0;i<44;i++){const p=findAt(.5,i<20?46:50,i<20?44:70);if(p)spots.push(p)}
 for(let i=0;i<34;i++){const x=rnd(36,53),z=rnd(-70,52);if(Math.abs(z+30)>18)spots.push([x,z,1])}
 for(let i=0;i<22;i++){const x=rnd(-60,40),z=rnd(40,53);if(Math.hypot(x,z-22)>9)spots.push([x,z,1])}
 const bark=new THREE.TextureLoader().load('bark.jpg');bark.wrapS=bark.wrapT=THREE.RepeatWrapping;bark.repeat.set(1,3);
 const TI=new THREE.InstancedMesh(trunkGeo,new THREE.MeshLambertMaterial({map:bark,color:0xc9b48e}),spots.length),FI=new THREE.InstancedMesh(frGeo,new THREE.MeshLambertMaterial({map:frT,alphaTest:.35,side:THREE.DoubleSide,transparent:true}),spots.length);
 spots.forEach(([x,z,edge],i)=>{const s=rnd(.85,1.25);dum.position.set(x,0,z);dum.rotation.set(0,Math.random()*6.3,0);dum.scale.set(s,s,s);dum.updateMatrix();TI.setMatrixAt(i,dum.matrix);FI.setMatrixAt(i,dum.matrix);if(!edge&&Math.abs(x)<48&&Math.abs(z)<48)addCov(B,{x,z,r:.35})});
 TI.castShadow=FI.castShadow=true;TI.frustumCulled=FI.frustumCulled=false;g.add(TI,FI);
 /* كثبان رمل خفيفة */
 const dun=new THREE.MeshLambertMaterial({map:ttex('sand',3,3),color:new THREE.Color(1.6,1.52,1.4)});
 for(let i=0;i<24;i++){const p=findAt(3,i<14?44:50,i<14?44:72,60);if(!p)continue;const m=mesh(geo('dune',()=>new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2)),dun,p[0],-.02,p[1],g);m.scale.set(rnd(2.5,4.5),rnd(.35,.6),rnd(2,3.5));m.rotation.y=Math.random()*3;m.castShadow=false}
 /* قارب على الشط */
 {const bt=new THREE.Group();bt.position.set(50,0,30);bt.rotation.y=.5;g.add(bt);const hull=new THREE.Shape();hull.moveTo(-1.1,0);hull.lineTo(1.1,0);hull.lineTo(1.4,.9);hull.lineTo(-1.4,.9);
  const hg=new THREE.ExtrudeGeometry(hull,{depth:5,bevelEnabled:false});hg.translate(0,0,-2.5);const h=mesh(hg,0x2f5d7a,0,.05,0,bt);bt.rotation.z=.12;
  bx(2.6,.08,4.8,0x8a6a44,0,.92,0,bt);bx(.08,.08,1,0x8a6a44,0,.9,2.6,bt);cyl(.05,.05,2.5,0x4a3a2a,0,2.1,-.5,bt);addCov(B,{x:50,z:30,hx:1.4,hz:2.6,low:true})}
 /* منارة على صخرة جوا البحر */
 {const lh=new THREE.Group();lh.position.set(78,0,-40);g.add(lh);const rm=mesh(rockGs[1],0x8a8270,0,1,0,lh);rm.scale.set(6,3,6);
  for(let i=0;i<5;i++)cyl(1.5-i*.16,1.6-i*.16,2.6,i%2?0xb3261e:0xf1ede4,0,3.5+i*2.6,0,lh,14);
  cyl(.9,.9,1.4,0x333333,0,17.2,0,lh,12);mesh(new THREE.SphereGeometry(.55,10,8),new THREE.MeshBasicMaterial({color:0xfff2b0}),0,17.2,0,lh);cyl(.1,1.2,1.2,0xb3261e,0,18.5,0,lh,12)}
 /* جروف بحرية ورا القلعة وعالجانب */
 g.add(peaks([...ring(16,112,140,p=>p[1]<-20||p[0]<-40),[-98,-100,24,13],[-40,-122,28,15],[30,-124,26,12],[-116,-25,22,10]].map(p=>p.length>2?p:[p[0],p[1],rnd(16,26),rnd(7,14),9]),'cliff',false,0xe8dcc0));
 /* صخور الشط */
 for(let i=0;i<10;i++){const z=rnd(-80,50);const m=mesh(rockGs[i%3],0x8a8270,rnd(53,58),.2,z,g);const s=rnd(.8,1.8);m.scale.set(s*1.3,s*.7,s);m.rotation.y=Math.random()*3;if(M_rock)m.material=M_rock}
 /* صوت موج البحر (مولّد) */
 B.t=0;B.up=dt=>{seaT.offset.x+=dt*.008;seaT.offset.y=Math.sin(B.t+=dt*.4)*.01;foamM.opacity=.35+Math.sin(B.t*2.2)*.15;
  if(AC&&!B.snd&&typeof noiseBuf!=='undefined'&&noiseBuf){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g1=AC.createGain(),g2=AC.createGain(),o=AC.createOscillator(),og=AC.createGain();
   s.buffer=noiseBuf;s.loop=true;f.type='lowpass';f.frequency.value=520;g1.gain.value=.05;o.frequency.value=.12;og.gain.value=.035;o.connect(og);og.connect(g1.gain);s.connect(f);f.connect(g1);g1.connect(g2);g2.connect(master);s.start();o.start();g2.gain.value=curTh==='coast'?1:0;B.snd=g2}}},

/* ---------- الجبال: قمم تلجية حوالين، صخور كبيرة، بقع تلج ---------- */
mountain(B){const g=B.g;outcrops(B,16,'rockface',0xd8d4c8);
 g.add(peaks(ring(18,150,205).map(([x,z])=>[x,z,rnd(32,55),rnd(45,85),11]),'rockface',true));
 g.add(peaks(ring(16,104,128).map(([x,z])=>[x,z,rnd(12,20),rnd(14,26),9]),'rockface',false,0xd8d4c8));
 const big=M_rock||new THREE.MeshLambertMaterial({map:ttex('rockface',1,1)});
 for(let i=0;i<15;i++){const s=rnd(2.2,3.6),p=findAt(s+1,i<9?42:70,i<9?40:68,120);if(!p)continue;const m=mesh(rockGs[i%3],big,p[0],s*.45,p[1],g);m.scale.set(s*1.2,s,s*1.05);m.rotation.y=Math.random()*3;addCov(B,{x:p[0],z:p[1],r:s*1.1})}
 const snowM=new THREE.MeshLambertMaterial({color:0xf3f6fa,transparent:true,opacity:.9,depthWrite:false});
 for(let i=0;i<46;i++){const x=rnd(-78,78),z=rnd(-78,78);if(Math.abs(x)<5||x*x+z*z>78*78)continue;const m=new THREE.Mesh(geo('snowp',()=>new THREE.CircleGeometry(1,12)),snowM);m.rotation.x=-Math.PI/2;m.position.set(x,.04,z);m.scale.set(rnd(1,3),rnd(.7,2),1);g.add(m)}},

/* ---------- المدينة: بنايات بشبابيك حوالين، أنقاض، سيارات محروقة، حواجز وأعمدة ضو ---------- */
city(B){const g=B.g;
 const facade=(base,win)=>tex(256,(c,s)=>{c.fillStyle=base;c.fillRect(0,0,s,s);for(let i=0;i<500;i++){c.fillStyle='rgba(0,0,0,'+Math.random()*.08+')';c.fillRect(Math.random()*s,Math.random()*s,3,3)}
  for(let fy=0;fy<4;fy++){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,fy*64+60,s,4);for(let wx=0;wx<4;wx++){const r=Math.random();c.fillStyle=r<.12?'#0c0c0c':r<.2?'#d9c27a':win;c.fillRect(wx*64+14,fy*64+14,36,38);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(wx*64+14,fy*64+14,36,4);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(wx*64+31,fy*64+14,2,38)}}});
 const mats=[facade('#9a9286','#2c3a44'),facade('#b5a58c','#34444f'),facade('#7d7f84','#1f2a33'),facade('#a46e55','#2a3640')].map(t=>new THREE.MeshLambertMaterial({map:t}));
 const roofM=lam(0x4a4a48);
 const box=(w,h,d)=>{const gg=new THREE.BoxGeometry(w,h,d),uv=gg.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let j=0;j<4;j++){const i=f*4+j;uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(dm[f][0]/8)),uv.getY(i)*Math.max(1,Math.round(dm[f][1]/12)))}return gg};
 const per=[[],[],[],[]],roofs=[];
 for(let x=-140;x<=140;x+=14)for(let z=-140;z<=140;z+=14){const rr=Math.hypot(x,z),near=rr<96;if(rr<52)continue;
  /* البنايات القريبة صلبة وواطية شوي، وبيناتها شوارع لتتنقّل وتتخبّى */
  if(near&&(Math.abs(x)<8||CAMP_SPOTS.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<13)||Math.random()<.22))continue;if(!near&&Math.random()<.15)continue;
  const w=rnd(8,10.5),d=rnd(8,10.5),h=near?3.6*Math.round(rnd(1,2.4)):12*Math.round(rnd(1,3.6)),ox=near?0:rnd(-1,1),oz=near?0:rnd(-1,1);
  const k=Math.floor(Math.random()*4),gg=box(w,h,d);gg.translate(x+ox,h/2,z+oz);per[k].push(gg);if(near){addCov(B,{x:x+ox,z:z+oz,hx:w/2,hz:d/2});(B.occ=B.occ||[]).push(new THREE.Box3(new THREE.Vector3(x-w/2,0,z-d/2),new THREE.Vector3(x+w/2,h,z+d/2)))}const rg=new THREE.BoxGeometry(w+.4,.5,d+.4);rg.translate(x,h+.25,z);roofs.push(rg)}
 per.forEach((l,k)=>{if(l.length){const m=new THREE.Mesh(mergeG(l),mats[k]);m.receiveShadow=true;g.add(m)}});g.add(new THREE.Mesh(mergeG(roofs),roofM));
 /* بنايات مهدّمة جوا (تتخبى فيها) */
 const ruinM=mats[0];
 for(let i=0;i<16;i++){const p=findAt(4.5,i<5?40:70,i<5?38:68,300);if(!p)continue;const [x,z]=p,w=rnd(6,8),d=rnd(5,7),rg=new THREE.Group();rg.position.set(x,0,z);g.add(rg);
  const walls=[[0,-d/2,w,.5],[-w/2,0,.5,d],[w/2,.6,.5,d-1.2]];walls.forEach(([a,b,ww,dd2],j)=>{const h=rnd(2.6,5.5);const m=new THREE.Mesh(box(ww,h,dd2),ruinM);m.position.set(a,h/2,b);m.castShadow=m.receiveShadow=true;rg.add(m);
   addCov(B,{x:x+a,z:z+b,hx:ww/2,hz:dd2/2,low:false})});
  for(let k=0;k<6;k++){const m=bx(rnd(.5,1.2),rnd(.3,.7),rnd(.5,1.2),0x8f8a80,rnd(-w/2,w/2),.25,rnd(-d/2,d/2),rg);m.rotation.set(rnd(0,.5),rnd(0,3),rnd(0,.5))}}
 /* سيارات محروقة */
 for(let i=0;i<18;i++){const p=findAt(2.4,i<7?44:72,i<7?42:70,300);if(!p)continue;const cg=new THREE.Group();cg.position.set(p[0],0,p[1]);cg.rotation.y=Math.random()*6.3;g.add(cg);
  bx(1.8,.75,4.2,0x3b2b22,0,.6,0,cg);bx(1.6,.6,2.1,0x2a211b,0,1.25,-.2,cg);bx(1.62,.45,1.9,0x0d0d0d,0,1.27,-.2,cg);
  [[-.85,1.35],[.85,1.35],[-.85,-1.35],[.85,-1.35]].forEach(([a,b])=>cyl(.36,.36,.25,0x141414,a,.36,b,cg,10).rotation.z=Math.PI/2);
  const r=Math.hypot(.9,2.1);addCov(B,{x:p[0],z:p[1],r:1.5,low:true})}
 /* حواجز إسمنت */
 for(let i=0;i<22;i++){const p=findAt(1.3,i<12?44:70,i<12?42:68,100);if(!p)continue;const a=Math.random()<.5?0:Math.PI/2;const m=bx(.55,.85,2.2,0xb9b5aa,p[0],.42,p[1],g);m.rotation.y=a;addCov(B,{x:p[0],z:p[1],hx:a?1.1:.3,hz:a?.3:1.1,low:true})}
 /* أعمدة ضو عطرف الطريق وخطوط الطريق */
 for(let z=-12;z<=28;z+=10)for(const sx of [-1,1]){const lp=new THREE.Group();lp.position.set(sx*4.4,0,z);g.add(lp);cyl(.07,.09,5,0x3a3d40,0,2.5,0,lp,8);bx(1.1,.08,.08,0x3a3d40,-sx*.5,4.95,0,lp);bx(.4,.12,.25,0x2a2a2a,-sx*1,4.9,0,lp)}
 const lineM=new THREE.MeshBasicMaterial({color:0xe8e2c8});for(let z=-14;z<=28;z+=3){const m=new THREE.Mesh(geo('dash',()=>new THREE.PlaneGeometry(.15,1.4)),lineM);m.rotation.x=-Math.PI/2;m.position.set(0,.035,z);g.add(m)}},

/* ---------- المستعمرة: قباب، وحدات سكن، ألواح شمسية، خزانات، برج اتصالات، هضاب حمرا ---------- */
colony(B){const g=B.g;outcrops(B,12,'redwall',0xe0a27a);
 const white=new THREE.MeshPhongMaterial({color:0xe9e4da,shininess:40}),stripe=lam(0xc0562a),dark=lam(0x2b2e33),steel=new THREE.MeshPhongMaterial({color:0x9aa1a8,shininess:60});
 g.add(peaks(ring(18,110,160).map(([x,z])=>[x,z,rnd(14,26),rnd(10,24),8]),'redwall',false,0xe0a27a));
 /* قباب */
 for(let i=0;i<13;i++){const r=rnd(2.6,4),p=findAt(r+1,i<5?40:70,i<5?38:68,300);if(!p)continue;const dg=new THREE.Group();dg.position.set(p[0],0,p[1]);g.add(dg);
  mesh(geo('dome',()=>new THREE.SphereGeometry(1,22,12,0,Math.PI*2,0,Math.PI/2)),white,0,0,0,dg).scale.setScalar(r);
  {const rg=mesh(geo('dring',()=>new THREE.TorusGeometry(1,.035,6,30)),stripe,0,r*.35,0,dg);rg.scale.set(r*.94,r*.94,r);rg.rotation.x=Math.PI/2}
  const ang=Math.random()*6.3;const door=bx(1.2,1.9,1.4,white,Math.sin(ang)*r*.95,.95,Math.cos(ang)*r*.95,dg);door.rotation.y=ang;bx(.8,1.5,.05,dark,Math.sin(ang)*(r*.95+.7),.8,Math.cos(ang)*(r*.95+.7),dg).rotation.y=ang;
  addCov(B,{x:p[0],z:p[1],r:r})}
 /* وحدات سكن أسطوانية */
 for(let i=0;i<7;i++){const p=findAt(4.5,i<4?40:68,i<4?38:66,300);if(!p)continue;const vert=Math.random()<.5,mg=new THREE.Group();mg.position.set(p[0],0,p[1]);if(vert)mg.rotation.y=Math.PI/2;g.add(mg);
  const c=cyl(1.3,1.3,7.5,white,0,1.75,0,mg,16);c.rotation.x=Math.PI/2;[-3.75,3.75].forEach(z=>cyl(1.32,1.32,.3,stripe,0,1.75,z,mg,16).rotation.x=Math.PI/2);
  [-2.5,0,2.5].forEach(z=>{bx(.3,.6,.3,steel,-.9,.3,z,mg);bx(.3,.6,.3,steel,.9,.3,z,mg);bx(.05,.4,.7,dark,1.31,2,z,mg)});
  addCov(B,{x:p[0],z:p[1],hx:vert?3.8:1.35,hz:vert?1.35:3.8,low:false})}
 /* ألواح شمسية */
 for(let i=0;i<7;i++){const p=findAt(3,i<4?42:70,i<4?40:68,300);if(!p)continue;const sg=new THREE.Group();sg.position.set(p[0],0,p[1]);sg.rotation.y=rnd(-.3,.3);g.add(sg);
  for(let k=-1;k<=1;k++){cyl(.06,.06,1,steel,k*2.3,.5,0,sg,6);const pn=bx(2.2,.06,1.4,0x1d2c4a,k*2.3,1.05,0,sg);pn.rotation.x=-.5;bx(2.22,.02,.02,steel,k*2.3,1.08,0,sg).rotation.x=-.5}
  addCov(B,{x:p[0],z:p[1],hx:3.5,hz:.8,low:true})}
 /* خزانات مي */
 for(let i=0;i<5;i++){const p=findAt(2,i<3?42:70,i<3?40:68,300);if(!p)continue;cyl(1.2,1.2,3.2,steel,p[0],1.6,p[1],g,16);cyl(1.25,1.25,.15,stripe,p[0],2.6,p[1],g,16);addCov(B,{x:p[0],z:p[1],r:1.25})}
 /* برج اتصالات مع صحن */
 {const p=findAt(1.5,38,36,120)||[30,24];const tg=new THREE.Group();tg.position.set(p[0],0,p[1]);g.add(tg);
  [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b])=>{const l=cyl(.05,.05,12,steel,a*.6,6,b*.6,tg,6);l.rotation.z=a*.05;l.rotation.x=-b*.05});
  for(let y=1;y<12;y+=1.5)bx(.9,.05,.9,steel,0,y,0,tg);
  const dish=mesh(geo('dish',()=>new THREE.SphereGeometry(1.3,16,8,0,Math.PI*2,0,Math.PI/3.2)),white,0,12.5,0,tg);dish.rotation.x=-1.9;mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:0xff3322}),0,13.4,0,tg);
  addCov(B,{x:p[0],z:p[1],r:.7})}}
};
const THB={};
function skyCol(v){const th=THEMES[curTh],w=!v&&WX?WXS[WX]:null;hemi.color.set(v?0x7a45ff:w&&w.hemi||th.hemi[0]);hemi.groundColor.set(v?0x14062e:w&&w.gnd||th.hemi[1]);hemi.intensity=v?.55:th.hemi[2]*(w?w.hk:1);sun.color.set(w&&w.sunC||th.sun[0]);sun.intensity=v?.08:th.sun[1]*(w?w.sk:1);
 const sk=v?0x1c0b3a:w?w.sky:th.sky,fg=w?w.fog:th.fog;scene.background.set(sk);scene.fog.color.set(sk);scene.fog.near=fg[0];scene.fog.far=fg[1]}
function applyTheme(k){const th=THEMES[k]||THEMES.forest;curTh=k;
 for(const t of trees){if(!th.trees){if(t.g.visible){t.g.visible=false;t.thHid=1;const i=cov.indexOf(t.c);if(i>=0)cov.splice(i,1)}}else if(t.thHid){t.thHid=0;t.g.visible=true;if(!cov.includes(t.c))cov.push(t.c)}}
 GRASS.visible=!!th.grass;if(th.grass){GRASS.material.color.setHex(th.grass);GRASS.count=Math.round(GRASS.userData.n*(th.grassN||1))}
 BUSH.visible=!!th.bush;EDGE.forEach(m=>m.visible=!!th.edge);
 for(const key in THB){const B=THB[key],on=key===k;if(B.snd)B.snd.gain.value=on?1:0;if(B.g.visible!==on){B.g.visible=on;for(const c of B.cv){const i=cov.indexOf(c);if(on&&i<0)cov.push(c);if(!on&&i>=0)cov.splice(i,1)}}}
 if(!THB[k]&&BUILD[k]){const B={g:new THREE.Group(),cv:[],up:null};scene.add(B.g);THB[k]=B;BUILD[k](B);stoneUV()}
 const gm=ground.material;gm.map=th.g?ttex(th.g[0],th.g[1],th.g[1]):(GMAP_F||T_ground);gm.color.setRGB(...(th.gc||[1,1,1]));gm.needsUpdate=true;
 road.material.map=th.r?ttex(...th.r):(RMAP_F||T_dirt);road.material.color.setRGB(...(th.rc||[1,1,1]));road.material.needsUpdate=true;
 const wm=th.wall?ttex(th.wall,1,1):T_stone;if(wm)for(const m of [M_fort,M_conc]){m.map=wm;m.needsUpdate=true}
 if(M_rock)M_rock.color.setRGB(...(th.rock||[1,1,1]));
 WRECKS.forEach(w=>w.visible=k!=='moon'); /* ما في سيارات محروقة عالقمر */
 try{const L=k==='moon';bmP[2].color.setHex(L?0x56d8ff:0xfff1c0);bmE[2].color.setHex(L?0x7dff5a:0xffa070);bmP[2].opacity=bmE[2].opacity=L?.95:.55;BRASS.visible=COPPER.visible=!L}catch(e){} /* ليزر عالقمر: بس خيط الضو */
 skyCol(false);if(window.FORG)FORG.gain.value=th.amb}
function themeTick(dt){const B=THB[curTh];if(B&&B.up)B.up(dt)}

/* ===== الطائرة والمظلة ===== */
/* ===== طائرة نقل عسكرية (على طراز C-130): جسم انسيابي، جناح علوي مستدق، 4 محركات بمراوح، ذيل مرفوع ===== */
const planeTex=(()=>{const c=document.createElement('canvas'),W=512,H=256;c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#6b746a';g.fillRect(0,0,W,H);for(let i=0;i<2500;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*.05})`;g.fillRect(Math.random()*W,Math.random()*H,3,2)}
 g.strokeStyle='rgba(30,35,30,.45)';g.lineWidth=1.2;for(let x=0;x<W;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=42){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.fillStyle='rgba(20,25,20,.5)';for(let x=4;x<W;x+=8)for(let y=21;y<H;y+=42)g.fillRect(x,y,1.5,1.5);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
/* طيارة الإنزال الحقيقية C-17 (Muhamad Mirza Arrafi، CC BY 4.0). إذا لسا ما حمّلت، منرسم الطيارة القديمة */
let C17=null,C17L=0;
function glbLambert(m){m.traverse(o=>{if(!o.isMesh)return;if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals();const a=o.material,map=a.map;if(map)map.encoding=THREE.LinearEncoding;
 o.material=new THREE.MeshLambertMaterial({map:map||null,color:a.color?a.color.clone():0xffffff,transparent:a.transparent,opacity:a.opacity,alphaTest:a.alphaTest||0,side:a.side});o.castShadow=true})}
function loadC17(){if(C17||C17L)return;C17L=1;fetch('vehicles/c17.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);
  const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);const k=28/bb.getSize(new THREE.Vector3()).x;inner.scale.setScalar(k);
  w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-c.y,-c.z);C17=w},e=>{console.warn('c17',e);C17L=0})).catch(e=>{console.warn('c17',e);C17L=0})}
function makePlane(){if(C17){const g=C17.clone();g.userData={props:[]};return g}
 const g=new THREE.Group();g.userData.props=[];
 const M=new THREE.MeshLambertMaterial({map:planeTex}),Md=new THREE.MeshLambertMaterial({color:0x3f4740}),Mg=new THREE.MeshLambertMaterial({color:0x0e1a22}),Mb=new THREE.MeshLambertMaterial({color:0x161616});
 const add=(geo,m,x,y,z,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);(p||g).add(o);return o};
 /* الجسم: منحنى دوراني من الذيل للأنف، والذيل مرفوع لفوق */
 const prof=[[0,-13.4],[.3,-13.2],[.75,-11.5],[1.25,-9.5],[1.75,-7],[2,-4.5],[2.05,0],[2.05,5.5],[1.95,7.4],[1.7,8.7],[1.25,9.8],[.7,10.5],[.25,10.85],[0,10.95]].map(q=>new THREE.Vector2(q[0],q[1]));
 const fg=new THREE.LatheGeometry(prof,24),fp=fg.attributes.position;
 for(let i=0;i<fp.count;i++){const y=fp.getY(i);let x=fp.getX(i);if(y<-4)x-=(-4-y)*.17;if(y>7.5)x-=(y-7.5)*.06;fp.setX(i,x)}
 fg.computeVertexNormals();const fus=add(fg,M);fus.rotation.z=-Math.PI/2;fus.scale.set(1,1,1);
 /* زجاج قمرة القيادة وشبابيك الجنب */
 [-.95,-.32,.32,.95].forEach((z,i)=>{const w=add(new THREE.BoxGeometry(.75,.42,.5),Mg,8.95,1.32,z);w.rotation.z=-.55;w.rotation.y=z*.25});
 for(let x=-5;x<=5;x+=1.6)[-2.02,2.02].forEach(z=>{const w=add(new THREE.CircleGeometry(.2,10),Mg,x,.7,z);w.rotation.y=z>0?0:Math.PI});
 add(new THREE.BoxGeometry(1.4,1.9,.05),Md,6.2,-.1,2.04);  /* باب الجنب */
 /* بطن ومكان العجلات */
 [-1,1].forEach(sd=>{const sp=add(new THREE.BoxGeometry(6.5,1.1,.9),M,.2,-1.45,sd*1.85);sp.rotation.x=sd*.18});
 /* الجناح: شكل مستدق مبثوق */
 const ws=new THREE.Shape();ws.moveTo(2.2,0);ws.lineTo(1.5,14.5);ws.lineTo(-.6,14.5);ws.lineTo(-2,0);ws.lineTo(-.6,-14.5);ws.lineTo(1.5,-14.5);ws.closePath();
 const wg=new THREE.ExtrudeGeometry(ws,{depth:.32,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:1});const wing=add(wg,M,1.2,1.95,0);wing.rotation.x=-Math.PI/2;
 /* أربع محركات بمراوح */
 [-9.6,-5,5,9.6].forEach(z=>{const ng=new THREE.LatheGeometry([[0,-1.8],[.45,-1.6],[.62,-.6],[.6,1.4],[.42,2.2],[0,2.4]].map(q=>new THREE.Vector2(q[0],q[1])),14);
  const n=add(ng,Md,2.3,1.75,z);n.rotation.z=-Math.PI/2;
  const p=new THREE.Group();p.position.set(4.75,1.75,z);g.add(p);add(new THREE.ConeGeometry(.3,.6,12),Mb,.2,0,0,p).rotation.z=-Math.PI/2;
  for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.x=i*Math.PI/2;p.add(a);const bl=add(new THREE.BoxGeometry(.06,1.95,.28),Mb,0,1,0,a);bl.rotation.y=.35}
  const disc=add(new THREE.CircleGeometry(2,24),new THREE.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}),.05,0,0,p);disc.rotation.y=Math.PI/2;
  g.userData.props.push(p)});
 /* الذيل العمودي والأفقي */
 const fs=new THREE.Shape();fs.moveTo(-1,0);fs.lineTo(3.4,0);fs.lineTo(1.2,6);fs.lineTo(-.6,6);fs.closePath();
 const fin=add(new THREE.ExtrudeGeometry(fs,{depth:.28,bevelEnabled:false}),M,-13.6,1.9,-.14);
 add(new THREE.BoxGeometry(1.8,.6,.32),new THREE.MeshLambertMaterial({color:0x9a2f24}),-13.1,7.4,0).rotation.z=.33;
 const hs=new THREE.Shape();hs.moveTo(1.4,0);hs.lineTo(.4,5.4);hs.lineTo(-1,5.4);hs.lineTo(-1.6,0);hs.lineTo(-1,-5.4);hs.lineTo(.4,-5.4);hs.closePath();
 const hz=add(new THREE.ExtrudeGeometry(hs,{depth:.2,bevelEnabled:false}),M,-12.2,2.05,0);hz.rotation.x=-Math.PI/2;
 /* هوائي وضو أحمر */
 add(new THREE.BoxGeometry(.06,.7,.06),Mb,3,2.4,0);add(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xff3322}),-1,-1.95,0);
 return g}
function makeChute(){const g=new THREE.Group(),n=10;
 for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(2.3,3,6,i*Math.PI*2/n,Math.PI*2/n,0,Math.PI*.42),new THREE.MeshLambertMaterial({color:GV.eq.g3?new THREE.Color().setHSL(i/n,.85,.55):i%2?0x59683c:0x7c8555,side:THREE.DoubleSide}));m.position.y=3.3;m.scale.y=.8;g.add(m)}
 const pts=[];for(let i=0;i<n;i++){const a=i*Math.PI*2/n;pts.push(new THREE.Vector3(Math.cos(a)*2.23,3.75,Math.sin(a)*2.23),new THREE.Vector3(0,1.6,0))}
 g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x222222})));return g}

/* ===== التصادم والسواتر ===== */
const BODY=.65;
function push(p,r){for(let k=0;k<2;k++)for(const o of cov){if(o.low&&p.y>.55)continue; /* فوق الساتر المنخفض وقت القفز */
  if(o.r){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz),m=o.r+r;if(d<m&&d>0){p.x=o.x+dx/d*m;p.z=o.z+dz/d*m}}
  else{if(o.holes&&inHole(o,p.x,p.z))continue;const dx=p.x-o.x,dz=p.z-o.z,ox=o.hx+r-Math.abs(dx),oz=o.hz+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=dx<0?-ox:ox;else p.z+=dz<0?-oz:oz}}}
 if(TW||TRN)return; /* بالعمارة الحيطان هي الحدود */
 {const r=Math.hypot(p.x,p.z);if(r>MAPR){p.x*=MAPR/r;p.z*=MAPR/r}if(curTh==='coast'){if(PIER&&(onPier(p)||p!==P.position&&p.x>PIER.x0-4&&p.z>PIER.z0-4&&p.z<PIER.z1+4)){if(p!==P.position){p.x=clamp(p.x,PIER.x0+.6,PIER.x1-.6);p.z=clamp(p.z,PIER.z0+.6,PIER.z1-.6)}}else if(p===P.position&&SWIMOK()){p.x=Math.min(p.x,96);p.z=Math.min(p.z,96)}else{p.x=Math.min(p.x,52);p.z=Math.min(p.z,52)}}}} /* الخريطة دايرة نص قطرها 80م، وبالساحل البحر حد */
const MAPR=80;
const inside=(o,x,z,pad)=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+pad:Math.abs(x-o.x)<o.hx+pad&&Math.abs(z-o.z)<o.hz+pad&&!(o.holes&&inHole(o,x,z));
const nextTo=p=>cov.filter(o=>inside(o,p.x,p.z,1.25));
/* هل الطلقة بتوصل؟ الساتر المنخفض بيوقفها إلا إذا كان حدّ المطلق (بيطخ من فوقه) */
let LCT=0;
function lowClear(a,b,over){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;
 if(cov.some(o=>o.low&&!(o.pk>AIT)&&!over.includes(o)&&inside(o,x,z,.05)))return false}return true}
/* هل يوجد ساتر عالٍ بين نقطتين؟ */
function sight(a,b,skip){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(cov.some(o=>o!==skip&&!o.low&&inside(o,x,z,.05)))return false}return true}

/* ===== الرصاص والأعداء والغنائم ===== */
/* مقاطع دورانية من موديل الطلقة (bullet1.0.fbx): [ارتفاع، نص قطر] بوحدات الموديل */
const BUL_HEAD=[[244,0],[244,10.3],[247.5,12.1],[249.5,13.2],[262.5,17.4],[268,18.4],[272,18.7],[304,18.7],[312,18],[329,15.3],[350,11.2],[367,7.3],[370,5.9],[372.5,3.2],[373.2,0]],
 BUL_CASE=[[0,0],[0,26.6],[1.5,27.2],[19,27.2],[21,22],[29,22],[30.5,27.1],[100,26.1],[202,24.8],[221.5,19.4],[264.5,19.4],[265,16.7],[250,16.7]];
function latheOf(pr,s,y0,seg){return new THREE.LatheGeometry(pr.map(([y,r])=>new THREE.Vector2(Math.max(r*s,.00005),(y-y0)*s)),seg)}
/* الرصاصة: جسم نحاسي (أسطوانة + راس مدبّب) وخيط ضو رفيع وخفيف وراها (أثر الطلقة)، بدل عود النار الأحمر. جسم وحدة بمادتين */
const bg=(()=>{const P=[],N=[],G=[];const add=(g,m)=>{g=g.toNonIndexed();const s=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);G.push([s,P.length/3-s,m])};
  /* شكل الرصاصة من موديل bullet1.0.fbx يلي بعته صاحب اللعبة: أخدنا مقطعه الدوراني (boat-tail spitzer) وعملناه Lathe خفيف بدل 9 آلاف مثلث */
 const lg=latheOf(BUL_HEAD,.0013,308.5,10);lg.rotateX(Math.PI/2);add(lg,1);
 const tr=new THREE.CylinderGeometry(.007,.0015,1.6,5,1,true);tr.rotateX(Math.PI/2);tr.translate(0,0,-.85);add(tr,2);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));for(const [s,c,m] of G)g.addGroup(s,c,m);return g})();
const BRASS=new THREE.MeshPhongMaterial({color:0xc9962e,emissive:0x4a3208,specular:0xfff0b0,shininess:70}),COPPER=new THREE.MeshPhongMaterial({color:0xa4532a,emissive:0x2a1004,specular:0xffc090,shininess:80});
const trM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false});
const bmP=[BRASS,COPPER,trM(0xfff1c0)],bmE=[BRASS,COPPER,trM(0xffa070)];
/* ===== وميض الفوّهة + فشك فاضي: مخزون ثابت (ما في إنشاء بكل طلقة)، ومن غير أضواء حقيقية لحتى ما تتقل ===== */
const MZT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,235,1)');r.addColorStop(.25,'rgba(255,215,120,.95)');r.addColorStop(.6,'rgba(255,130,30,.35)');r.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
 return new THREE.CanvasTexture(c)})(); /* ومضة مدوّرة ناعمة بس (شلنا الأشعة لأنها كانت تبيّن متل نجوم مضوية) */
const MZ=[],MZN=10;for(let i=0;i<MZN;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:MZT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.visible=false;sp.renderOrder=6;scene.add(sp);MZ.push({sp,t:0})}let MZI=0;
const CSG=latheOf(BUL_CASE,.00055,132,8),CSM=new THREE.MeshPhongMaterial({color:0xd4a030,specular:0xffe7a0,shininess:60,side:THREE.DoubleSide}),CS=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(CSG,CSM);m.visible=false;scene.add(m);CS.push({m,t:0,vx:0,vy:0,vz:0})}let CSI=0;
function muzzle(x,y,z,a,team,big){if(!MZ_ON){muzzleCase(x,y,z,a,team);return}const o=MZ[MZI++%MZN];o.sp.position.set(x+Math.sin(a)*.95,y,z+Math.cos(a)*.95);const k=(big?.5:.32)*rnd(.8,1.1);o.sp.scale.set(k,k,k);o.sp.material.rotation=Math.random()*6.28;o.sp.material.opacity=1;o.sp.visible=true;o.t=.06;
 muzzleCase(x,y,z,a,team)}
/* صاحب اللعبة ما بدّه الومضة الصفرا عند الفوّهة (كانت تبيّن متل أضواء عالشاشة)، فبس الفشكة بتنط */
const MZ_ON=false;
function muzzleCase(x,y,z,a,team){
 if(team){const c=CS[CSI++%CS.length],sd=a-Math.PI/2;c.m.position.set(x+Math.sin(a)*.3,y-.1,z+Math.cos(a)*.3);c.vx=Math.sin(sd)*rnd(1.6,2.6);c.vz=Math.cos(sd)*rnd(1.6,2.6);c.vy=rnd(2,3);c.t=.9;c.m.visible=true}}
/* ===== غبار وآثار دواليب: غبار تحت إجرين المقاتل وهو راكض، ورا الشاحنة والدبابة والحصان، وتحت الهليكوبتر قريب من الأرض، وآثار دواليب بتضل عالأرض. مخزون ثابت ===== */
const DSTT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<7;i++){const x=20+Math.random()*24,y=20+Math.random()*24,r=g.createRadialGradient(x,y,0,x,y,22);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}return new THREE.CanvasTexture(c)})();
const DST=[];for(let i=0;i<56;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:DSTT,transparent:true,depthWrite:false,opacity:0}));sp.visible=false;scene.add(sp);DST.push({sp,t:0,L:1,s0:1,s1:2,vx:0,vy:0,vz:0,a:.5})}let DSI=0;
const DCOL={forest:0x9a8a66,coast:0xe0cfa0,mountain:0xa49e92,city:0xaaa69e,colony:0xc09470,moon:0xc4c4c8,tower:0xa0a0a0};
function puff(x,y,z,s0,s1,L,a,vx,vz,vy){const o=DST[DSI++%DST.length];o.sp.position.set(x,y,z);o.sp.material.color.setHex(DCOL[curTh]||0xa89878);o.sp.material.rotation=Math.random()*6.28;o.t=L;o.L=L;o.s0=s0;o.s1=s1;o.a=a;o.vx=vx||0;o.vz=vz||0;o.vy=vy==null?.5:vy;o.sp.visible=true}
const TRKG=new THREE.PlaneGeometry(.32,.55);TRKG.rotateX(-Math.PI/2);const TRKM=new THREE.MeshBasicMaterial({color:0x2a2218,transparent:true,opacity:.4,depthWrite:false});
const TRK=[];for(let i=0;i<160;i++){const m=new THREE.Mesh(TRKG,TRKM);m.visible=false;m.renderOrder=1;scene.add(m);TRK.push(m)}let TKI=0;
function track(x,z,h,w){const m=TRK[TKI++%TRK.length];m.position.set(x,.035,z);m.rotation.y=h;m.scale.x=w||1;m.visible=true}
const DSL={p:null,c:null,t:null,h:null,ht:0};
function dustClear(){for(const o of DST){o.t=0;o.sp.visible=false}for(const m of TRK)m.visible=false;DSL.p=DSL.c=DSL.t=DSL.h=null}
function dustTick(dt){for(const o of DST)if(o.t>0){o.t-=dt;const k=1-o.t/o.L,s=o.s0+(o.s1-o.s0)*Math.sqrt(k);o.sp.scale.set(s,s,s);o.sp.position.x+=o.vx*dt;o.sp.position.z+=o.vz*dt;o.sp.position.y+=o.vy*dt;o.vx*=1-dt*2;o.vz*=1-dt*2;
  o.sp.material.opacity=o.a*(k<.15?k/.15:1-(k-.15)/.85);if(o.t<=0)o.sp.visible=false}
 if(state!=='play'||curTh==='tower'||(typeof isTrain==='function'&&isTrain()))return;const far=(a,b,d)=>!a||Math.hypot(a.x-b.x,a.z-b.z)>d;
 /* المقاتل ماشي عالأرض */
 if(!vehNow()&&P.visible&&P.position.y<.15&&!P.userData.swim&&!P.userData.climb){const p=P.position;if(far(DSL.p,p,6))DSL.p={x:p.x,z:p.z};else if(far(DSL.p,p,(P.userData.st||0)?1.6:1.05)){const st=P.userData.st||0;if(!st)puff(p.x,.25,p.z,.45,1.5,.8,.62,(DSL.p.x-p.x)*.8,(DSL.p.z-p.z)*.8,.35);DSL.p={x:p.x,z:p.z}}}else DSL.p=null;
 /* الشاحنة والدبابة: آثار + غبار */
 for(const [V,on,key,wo,back,w] of [[CAR,CAR&&CAR.on,'c',.85,2.2,1],[TANK,typeof tankOn==='function'&&tankOn(),'t',1.25,2.8,1.5]]){if(!on||!V){DSL[key]=null;continue}const p=V.m.position,h=V.h,sx=Math.cos(h),sz=-Math.sin(h),bx=-Math.sin(h)*back,bz=-Math.cos(h)*back;
  if(far(DSL[key],p,8))DSL[key]={x:p.x,z:p.z};else if(far(DSL[key],p,.5)){for(const k of [wo,-wo])track(p.x+bx+sx*k,p.z+bz+sz*k,h,w);DSL[key]={x:p.x,z:p.z};
   if(Math.abs(V.v)>3.5&&curTh!=='city')for(const k of [wo,-wo])puff(p.x+bx*1.1+sx*k,.4,p.z+bz*1.1+sz*k,.7,2.6+Math.abs(V.v)*.08,1.1,.42,-Math.sin(h)*V.v*.15+rnd(-.4,.4),-Math.cos(h)*V.v*.15+rnd(-.4,.4),.6)}}
 /* الحصان */
 if(typeof horseOn==='function'&&horseOn()&&HRS){const p=HRS.m.position;if(far(DSL.h,p,8))DSL.h={x:p.x,z:p.z};else if(far(DSL.h,p,1.3)){if(Math.abs(HRS.v)>4)puff(p.x-Math.sin(HRS.h)*.9,.3,p.z-Math.cos(HRS.h)*.9,.5,1.7,.8,.45,rnd(-.3,.3),rnd(-.3,.3),.4);DSL.h={x:p.x,z:p.z}}}else DSL.h=null;
 /* الهليكوبتر قريبة من الأرض: الهوا بيطيّر غبار حواليها */
 if(typeof heliOn==='function'&&heliOn()&&HELI&&HELI.alt>.4&&HELI.alt<8){DSL.ht-=dt;if(DSL.ht<=0){DSL.ht=.05;const a=Math.random()*6.28,r=rnd(1.5,3),p=HELI.m.position,k=1-HELI.alt/8;puff(p.x+Math.cos(a)*r,.3,p.z+Math.sin(a)*r,.8,3.2,1,.5*k,Math.cos(a)*7*k,Math.sin(a)*7*k,.3)}}}
let SHLT=0;function gunFxTick(dt){dustTick(dt);if(GWR.length)gateWreckTick(dt);for(const o of MZ)if(o.t>0){o.t-=dt;o.sp.material.opacity=Math.max(0,o.t/.06);if(o.t<=0)o.sp.visible=false}
 for(const c of CS)if(c.t>0){c.t-=dt;const p=c.m.position;if(p.y>.03){c.vy-=18*dt;p.x+=c.vx*dt;p.y=Math.max(.03,p.y+c.vy*dt);p.z+=c.vz*dt;c.m.rotation.x+=dt*18;c.m.rotation.z+=dt*11;if(p.y<=.03){c.vy=0;c.vx*=.2;c.vz*=.2;if(performance.now()-SHLT>220){SHLT=performance.now();play('shells',.16,rnd(.85,1.25))}c.m.rotation.set(Math.PI/2,0,Math.random()*6)}}if(c.t<=0)c.m.visible=false}}
const SPM={};function spark(x,y,z,color,n,sp,life,size){if(QM==='low')n=Math.ceil(n/2);const m=SPM[color]||(SPM[color]=new THREE.MeshBasicMaterial({color}));for(let i=0;i<n;i++){const o=new THREE.Mesh(geo('p',()=>new THREE.BoxGeometry(.12,.12,.12)),m);o.position.set(x,y,z);o.scale.setScalar(size||1);scene.add(o);fxs.push({m:o,vx:rnd(-sp,sp),vy:rnd(0,sp),vz:rnd(-sp,sp),t:rnd(life*.5,life)})}}
/* ===== انفجارات حقيقية: كرة نار مضيئة بتكبر وبتطفى، دخان أسود بيطلع ويتوسّع، موجة ضغط عالأرض، شرارات، وأثر حريق ===== */
const fireTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<7;i++){const x=64+rnd(-18,18),y=64+rnd(-18,18),r=rnd(30,46),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,250,215,.95)');gr.addColorStop(.3,'rgba(255,205,95,.85)');gr.addColorStop(.6,'rgba(255,110,25,.5)');gr.addColorStop(1,'rgba(150,30,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 return new THREE.CanvasTexture(c)})();
const smokeTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');
 for(let i=0;i<14;i++){const x=64+rnd(-26,26),y=64+rnd(-26,26),r=rnd(18,34),gr=g.createRadialGradient(x,y,0,x,y,r),v=Math.round(rnd(150,235));gr.addColorStop(0,'rgba('+v+','+v+','+v+',.55)');gr.addColorStop(1,'rgba('+v+','+v+','+v+',0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 return new THREE.CanvasTexture(c)})();
const ringTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,30,64,64,64);gr.addColorStop(0,'rgba(255,220,160,0)');gr.addColorStop(.75,'rgba(255,230,190,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,z,z);return new THREE.CanvasTexture(c)})();
const scorchTex=(()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d');for(let i=0;i<10;i++){const x=64+rnd(-14,14),y=64+rnd(-14,14),r=rnd(24,50),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(18,14,10,.5)');gr.addColorStop(1,'rgba(18,14,10,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}return new THREE.CanvasTexture(c)})();
const EXP=[],flatG=new THREE.PlaneGeometry(1,1);flatG.rotateX(-Math.PI/2);
function sprite(map,add,x,y,z,col){const o=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col||0xffffff,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:0}));o.material.rotation=rnd(0,6.3);o.position.set(x,y,z);o.scale.setScalar(.01);scene.add(o);return o}
function flat(map,add,x,z,y){const o=new THREE.Mesh(flatG,new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:0}));o.position.set(x,y,z);o.rotation.y=rnd(0,6.3);o.scale.setScalar(.01);scene.add(o);return o}
function blast3d(x,y,z,s){s=s||1;const gy=y<2.6;
 EXP.push({o:sprite(fireTex,1,x,y+.3*s,z,0xfff4d0),k:'flash',t:0,life:.16,s0:1.5*s,s1:7*s});
 for(let i=0;i<8;i++)EXP.push({o:sprite(fireTex,1,x+rnd(-.7,.7)*s,y+rnd(-.1,.9)*s,z+rnd(-.7,.7)*s),k:'fire',t:-rnd(0,.08),life:rnd(.45,.8),s0:rnd(.8,1.5)*s,s1:rnd(3,4.6)*s,vy:rnd(.6,2.2),vx:rnd(-1,1),vz:rnd(-1,1)});
 for(let i=0;i<10;i++){const v=rnd(.22,.4);EXP.push({o:sprite(smokeTex,0,x+rnd(-.8,.8)*s,y+rnd(0,1)*s,z+rnd(-.8,.8)*s,new THREE.Color(v,v*.96,v*.92)),k:'smoke',t:-rnd(.05,.35),life:rnd(2.2,3.6),s0:rnd(1.4,2.2)*s,s1:rnd(5,7.5)*s,vy:rnd(.9,2),vx:rnd(-.6,.6),vz:rnd(-.6,.6),a:rnd(.7,.95)})}
 if(gy){EXP.push({o:flat(ringTex,1,x,z,.12),k:'ring',t:0,life:.38,s0:1*s,s1:11*s});EXP.push({o:flat(scorchTex,0,x,z,.03+Math.random()*.02),k:'scorch',t:0,life:12,s0:3.6*s,s1:3.6*s})}
 spark(x,y,z,0xffc860,14,9*s,.55,.35);spark(x,y,z,0x2a2622,Math.round(8*s),7*s,1.3,.7)}
/* دخان ونار صغار (حريق بعد الانهيار) */
function puff(x,y,z,s){s=s||1;EXP.push({o:sprite(fireTex,1,x,y,z),k:'fire',t:0,life:rnd(.35,.6),s0:.6*s,s1:2.2*s,vy:rnd(.8,1.8),vx:0,vz:0});
 const v=rnd(.2,.35);EXP.push({o:sprite(smokeTex,0,x,y+.4*s,z,new THREE.Color(v,v,v)),k:'smoke',t:-.1,life:rnd(1.6,2.4),s0:1.2*s,s1:4*s,vy:rnd(1,1.8),vx:rnd(-.3,.3),vz:rnd(-.3,.3),a:.75})}
function expUpdate(dt){for(let i=EXP.length-1;i>=0;i--){const e=EXP[i],o=e.o;e.t+=dt;if(e.t<0)continue;const k=e.t/e.life;
 if(k>=1){scene.remove(o);o.material.dispose();EXP.splice(i,1);continue}
 const ease=1-(1-k)*(1-k),sc=e.s0+(e.s1-e.s0)*(e.k==='smoke'?1-(1-k)*(1-k)*(1-k):ease);o.scale.set(sc,sc,sc);const m=o.material;
 if(e.k==='flash')m.opacity=1-k;
 else if(e.k==='fire'){m.opacity=k<.12?k/.12:1-(k-.12)/.88;m.color.setRGB(1,1-k*.45,1-k*.85);o.position.y+=e.vy*dt;o.position.x+=e.vx*dt;o.position.z+=e.vz*dt;m.rotation+=dt*.6}
 else if(e.k==='smoke'){m.opacity=(k<.12?k/.12:1-(k-.12)/.88)*e.a;o.position.y+=e.vy*dt*(1-k*.7);o.position.x+=e.vx*dt;o.position.z+=e.vz*dt;m.rotation+=dt*.25}
 else if(e.k==='ring')m.opacity=(1-k)*.9;
 else if(e.k==='scorch')m.opacity=k<.02?k/.02*.85:k>.75?(1-k)/.25*.85:.85}}
function blocked(b,x,z){for(const o of cov){if(o===b.skip||!inside(o,x,z,.05))continue;
  if(o.low&&b.vy&&b.m.position.y>1.8)continue;
  if(b.vy&&b.m.position.y>FH+.15&&o!==BASE_COV)continue; /* رصاص الأبراج ولها بيمر فوق السور */ /* الرصاص من السور وإليه يمر فوق الساتر المنخفض */
  if(o.low){if(b.team&&o.pk>AIT)continue;if(b.over.includes(o))continue;if(!b.team&&!covered&&b.exposed.includes(o))continue}
  return true}return false}
function shoot(from,x,z,team,d,sp,skip,vy){const a=Math.atan2(x,z)+(Math.random()-.5)*sp*2,s=Math.sin(a),c=Math.cos(a),m=new THREE.Mesh(bg,team?bmP:bmE);
 /* الرصاصة تبدأ من جسم المطلق حتى لا تخترق جداراً ملاصقاً له */
 m.position.set(from.x,(from.y>1?from.y:0)+1.35,from.z);m.rotation.order='YXZ';m.rotation.y=a;if(vy)m.rotation.x=Math.atan2(-vy,34);if(d>1)m.scale.set(1.7,1.7,1.3);scene.add(m);muzzle(from.x,m.position.y,from.z,a,team,d>1);
 bul.push({m,vx:s*34,vz:c*34,t:1.1,team,d,skip,vy:vy||0,over:nextTo(from),exposed:team?[]:nextTo(P.position)})}
/* مواقع الحراس فوق السور */
const POSTS=[[-6.5,GZ,'l'],[6.5,GZ,'r'],[-13,-24,'w'],[13,-24,'e']];
/* أنواع الأعداء الجديدة بالساحة: مقتحم (رمادي غامق، سريع، رشقة من قريب) وقنّاص (أخضر، ثابت وبعيد، بيأشّر بليزر أحمر قبل ما يطخ) */
const TINT={rush:0x4a4a52,snip:0x5f7a45};let SNIPHINT=0,RUSHHINT=0;
const fieldKind=i=>mission===3&&i>=1&&i<=2?'rush':mission===6&&i<=2?'snip':mission>=2&&i===0?'snip':mission>=2&&i===1?'rush':mission>=4&&i===2?'rush':'field';
/* بعد المرحلة 40 الأعداء بيضلّو يقوّو شوي شوي (كانوا يوقفو، واللاعب بيقوى بالقدرات والترقيات): k لكل مرحلة، لحد المرحلة 100 */
function LATE(k){return 1+k*Math.max(0,Math.min(60,mission-40))}
function spawnEnemy(kind,slot){const rr=Math.random(),w=kind==='rush'||kind==='snip'?1:kind==='guard'?(rr<.75?1:0):rr<.3?0:rr<.82?1:2,g=man(true,w);g.userData.kind=kind;const e={g,w,kind:kind||'yard',hp:(3+Math.floor(ML()/2))*LATE(.01)*NGM(),cd:rnd(.8,2.4),side:Math.random()<.5?1:-1,stuck:0};
 if(kind==='guard'){const q=POSTS[slot];g.position.set(q[0],FH,q[1]);e.wc=FW[q[2]]}
 else if(kind==='field'||kind==='rush'){let x,z,i=0;do{x=rnd(-30,30);z=rnd(-12,2)}while(!free(x,z,.8)&&++i<80);g.position.set(x,0,z)}
 else if(kind==='snip'){let x,z,i=0;do{x=(Math.random()<.5?-1:1)*rnd(16,32);z=rnd(-15,-4)}while(!free(x,z,.8)&&++i<120);g.position.set(x,0,z)}
 else{const k=slot||0;g.position.set((k%2?1:-1)*(3+(k>>1)%4*2.2)+rnd(-.4,.4),0,-21.8-(k>>3)*1.6)}
 if(TINT[kind]){g.userData.tint=TINT[kind];if(kind==='rush')e.hp=Math.max(2,Math.round(e.hp*.7))}
 scene.add(g);en.push(e);fitGuns(g)}
/* أكياس الدم */
const meds=[],M_blood=phong(0xb3121c,70,0x883333),M_white=new THREE.MeshBasicMaterial({color:0xffffff});
function medBag(x,z){const m=new THREE.Group();bx(.5,.66,.2,M_blood,0,0,0,m);bx(.38,.1,.18,M_blood,0,-.37,0,m);bx(.2,.07,.08,0xd8d8d8,0,.37,0,m);
 [.115,-.115].forEach(z=>{bx(.3,.1,.02,M_white,0,0,z,m);bx(.1,.3,.02,M_white,0,0,z,m)});cyl(.025,.025,.3,0xc8d4da,.12,-.55,0,m);m.scale.setScalar(1.15);m.position.set(x,.8,z);scene.add(m);meds.push({m})}
function medUpdate(dt){for(let i=meds.length-1;i>=0;i--){const c=meds[i];c.m.rotation.y+=dt*2.2;if(hp<MAXHP()&&dd(c.m.position,P.position)<1.6){hp=Math.min(MAXHP(),hp+35);toast('🩸 كيس دم: +35 صحة');SND.pick();scene.remove(c.m);meds.splice(i,1)}}}
/* الاختراق: تفجير الباب أو إلهاء الحراس */
let breach=null,total=8;
const GP={x:0,z:GZ};
function gateBomb(){if(state!=='play'||gate.open||breach||dd(P.position,{x:0,z:GZ+1})>4.5)return;
 const m=new THREE.Group();bx(.7,.5,.3,M_olive,0,.3,0,m);bx(.72,.08,.32,M_black,0,.3,0,m);const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:0xff3322}));f.position.y=.65;m.add(f);
 m.position.set(clamp(P.position.x,-1.8,1.8),0,GZ+.75);scene.add(m);breach={type:'bomb',m,f,t:3,tick:0};toast('💣 ابتعد عن الباب!');breachUI()}
function lure(){if(state!=='play'||gate.open||breach||dd(P.position,GP)>28||inFort(P.position))return;
 const m=new THREE.Group();bx(.6,.4,.35,M_black,0,.22,0,m);cyl(.025,.025,.9,M_steel,.2,.85,0,m);const f=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x44ff66}));f.position.set(.2,1.33,0);m.add(f);
 m.position.set(P.position.x,0,P.position.z);scene.add(m);breach={type:'lure',m,f,t:2.5,tick:0,active:false};toast('📻 ابتعد واختبئ! الطُّعم رح يشتغل');breachUI()}
function breachUpdate(dt){const b=breach;if(!b)return;b.t-=dt;b.tick-=dt;b.f.visible=Math.floor(b.t*8)%2===0;
 if(b.tick<=0){b.type==='bomb'?SND.tick():SND.beep(b.active?1100:600);b.tick=b.type==='bomb'?Math.max(.12,b.t*.2):.35}
 if(b.t>0)return;
 if(b.type==='bomb'){const p=b.m.position;SND.boom();blast3d(0,1.2,GZ,1.4);spark(0,1,GZ,0x6a4a28,12,8,1.4,1.6);
  if(dd(p,P.position)<4.5){hp=Math.max(1,hp-30);SND.hurt();toast('💥 كنت قريب كتير! −30 صحة')}else toast('💥 انفتح الباب، اقتحم!');
  openGate(true);gateWreck(0,-1,9);scene.remove(b.m);breach=null}
 else if(!b.active){b.active=true;b.t=10;openGate(false);toast('📻 الأعداء طالعين من السور!')}
 else{scene.remove(b.m);breach=null;toast('⚠️ انتبهوا للخدعة!')}}
function breachUI(){const on=state==='play'&&!gate.open&&!breach,bomb=on&&dd(P.position,{x:0,z:GZ+1})<=4.5,lu=on&&dd(P.position,GP)<=28&&!inFort(P.position);
 sty('gbomb','display',bomb?'block':'none');sty('lure','display',lu?'block':'none');sty('breach','display',bomb||lu?'flex':'none')}
function onKill(e){if(e.boss)MS.boss=1;if(e.lw==null)return;const w=W[e.lw];MS.k[e.lw]=(MS.k[e.lw]||0)+1;
 if(e.kind==='rush'&&w.pel)MS.rush++;if(w.zoom){if(e.kind==='snip'&&e.ld>25)MS.snipFar++;if(!e.spot)MS.stealth++}
 const r=reqRows(mission)[0];if(!r[0]&&r[3]>1&&r[2]>0)toast('🎯 '+r[2]+'/'+r[3]+' · '+goal(mission).t)}
/* ===== تكتيك الأعداء: سواتر، التفاف، وقنّاص بيغيّر مكانه ===== */
let AIT=0,COVHINT=0,SNMHINT=0,PSHOT=-9,ALT=-9,NADT=-9,PSTILL={x:0,z:0,t:0};
/* ===== توازن الصعوبة =====
   ضرر طلقة العدو بيطلع شوي شوي مع المراحل (3.6 بالأولى، 7 من حوالي المرحلة 27). وإذا متت أكتر من مرة بنفس المرحلة منخفّف 12% كل مرة (لحد 36%) */
let ARMR=0,LHURT=-9,RHP=0,DTH={};try{DTH=JSON.parse(localStorage.getItem('mk_dth')||'{}')}catch(e){}
const NGM=()=>1+.2*Math.min(5,NGP); /* لعبة جديدة+: كل دورة الأعداء أقوى 20% */
const EDM=()=>1-Math.min(.36,Math.max(0,((DTH[mission]||0)-1))*.12),EDMG=()=>(3.5+Math.min(3.5,ML()*.13)+3*(LATE(.0167)-1))*EDM()*(mission===2?.85:mission===3?.78:1)*NGM() /* المرحلتين 2 و3: كانوا قفزة صعبة بعد الأولى (فحص بلاعب آلي) */;
/* الدرع 🦺: بيمتص 70% من الطلقة لحد ما يخلص (50 نقطة) */
function pHit(v){if(ARMR>0){const a=Math.min(ARMR,v*.7);ARMR-=a;v-=a;play('armor',.5,rnd(.9,1.15));if(ARMR<=0)toast(tl('🦺 الدرع انكسر!','🦺 Armor broken!'),1500)}hp-=v}
const VESTS=[];
function vest(x,z){const m=new THREE.Group();bx(.62,.72,.26,0x3c4a3a,0,0,0,m);bx(.44,.42,.06,0x55606a,0,.06,.15,m);bx(.44,.42,.06,0x55606a,0,.06,-.15,m);bx(.2,.18,.27,0x2b342a,.22,.36,0,m);bx(.2,.18,.27,0x2b342a,-.22,.36,0,m);
 m.position.set(x,.85,z);scene.add(m);VESTS.push(m)}
function vestTick(dt){for(let i=VESTS.length-1;i>=0;i--){const m=VESTS[i];m.rotation.y+=dt*2;m.position.y=.85+Math.sin(AIT*3)*.08;if(dd(m.position,P.position)<1.6&&ARMR<50){ARMR=50;play('armor',.8);toast(tl('🦺 درع واقي: بيمتص الطلقات لحد ما ينكسر','🦺 Body armor: absorbs bullets until it breaks'));scene.remove(m);VESTS.splice(i,1)}}
 /* الصحة بترجع لحالها لـ 60% إذا ما انصبت 6 ثواني */
 if(hp<RHP-.01)LHURT=AIT;if(state==="play"&&hp>0&&AIT-LHURT>6&&hp<MAXHP()*.6)hp=Math.min(MAXHP()*.6,hp+dt*4);RHP=hp}
function vestClear(){for(const m of VESTS)scene.remove(m);VESTS.length=0;ARMR=0}
/* الدورية بس بالمراحل العادية (من 4)، مش بالبرج/القطار/الطور الأخير */
const PATROL=()=>mission>=4&&!TW&&!TRN&&!(PH&&(PH.st==='ext'||PH.st==='mid'));
function patrol(e,dt){const p=e.g.position;if(!e.home)e.home={x:p.x,z:p.z};
 if(!e.pw||(e.pwt-=dt)<=-rnd(1,3)){let x=p.x,z=p.z;for(let i=0;i<10;i++){x=e.home.x+rnd(-7,7);z=e.home.z+rnd(-7,7);if(spotOK(x,z,.6))break}e.pw={x,z};e.pwt=6}
 const vx=e.pw.x-p.x,vz=e.pw.z-p.z,l=Math.hypot(vx,vz);
 if(l>.4&&e.pwt>0){const ox=p.x,oz=p.z;p.x+=vx/l*1.3*dt;p.z+=vz/l*1.3*dt;push(p,BODY);if(Math.hypot(p.x-ox,p.z-oz)<.005)e.pwt=0;turn(e.g,Math.atan2(vx,vz),4,dt)}else e.pwt=Math.min(e.pwt,0);
 anim(e.g,dt,false);return true}
/* «هاي هوّ!»: صوت واحد كل كم ثانية، وكل يلي حواليه بـ 26 متر بيعرفوا وين انت */
function foeAlert(e){const p=e.g.position;if(e.kind==='guard'&&!gate.open)return;
 if(state==='play'&&!e.yell){e.yell=1;if(e.kind==='rush'||!shout('spot',p))foeVox(e.kind==='rush'?'foe_charge':'foe_alert',p,.8)}
 if(AIT-ALT>4&&state==='play'){ALT=AIT;play('alert',.75*Math.max(.35,near(p)),rnd(.92,1.08));dmgNum(p.x,2.5,p.z,'❗','k')}
 for(const q of en)if(q!==e&&!q.spot&&q.hp>0&&dd(q.g.position,p)<26)q.spot=1}
/* لما تضل متخبّي بنفس المحل كم ثانية، عدو قريب بيرميلك قنبلة (من المرحلة 6). بتبيّن دايرة حمرا وعندك ثانية ونص تهرب */
function foeNade(e,dt,d){if(mission<6||TW||TRN||(e.boss&&e.cb)||e.wc||state!=='play'||vehNow())return false;
 if(AIT-NADT<9||d<7||d>17||(e.nd||0)>AIT||PSTILL.t<3.5||sight(e.g.position,P.position))return false;
 NADT=AIT;e.nd=AIT+16;const p=e.g.position,t={x:P.position.x+rnd(-1.2,1.2),z:P.position.z+rnd(-1.2,1.2)};
 const g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshPhongMaterial({color:0x3d3d33}));b.scale.y=1.2;g.add(b);const L=new THREE.Mesh(new THREE.SphereGeometry(.04,6,4),new THREE.MeshBasicMaterial({color:0xff2a1a}));L.position.y=.22;g.add(L);
 const y0=p.y+1.7;g.position.set(p.x,y0,p.z);scene.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R*.8-.3,GR_R*.8,40),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(t.x,.07,t.z);scene.add(ring);
 GRN.list.push({g,L,ring,foe:1,x0:p.x,z0:p.z,y0,x1:t.x,z1:t.z,T:.6+d*.035,h:2.4+d*.14,t:0,fuse:-1});turn(e.g,Math.atan2(t.x-p.x,t.z-p.z),99,1);e.g.userData.ft=.1;e.cd=1.5;
 if(!localStorage.getItem('mk_fnade')){localStorage.setItem('mk_fnade','1');toast(tl('💣 العدو رمالك قنبلة! اهرب من الدايرة الحمرا','💣 Enemy grenade! Run out of the red circle'),4500)}else toast(tl('💣 قنبلة!','💣 Grenade!'),1500);
 return true}
const spotOK=(x,z,r)=>Math.abs(x)<58&&Math.abs(z)<58&&!seaAt({x,z})&&!cov.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+r:Math.abs(x-o.x)<o.hx+r&&Math.abs(z-o.z)<o.hz+r);
/* بيدوّر على كيس رمل قريب، وبيوقف وراه من الجهة البعيدة عنك */
function pickCover(e){const p=e.g.position,Q=P.position,fin=inFort(p);let best=null,bs=1e9;
 for(const o of cov){if(!o.low||o.fort||o.pk===-1)continue;const dx=o.x-Q.x,dz=o.z-Q.z,dp=Math.hypot(dx,dz);if(dp<4.5||dp>19)continue;if(Math.hypot(o.x-p.x,o.z-p.z)>10)continue;
  const ux=dx/dp,uz=dz/dp,ext=o.r!=null?o.r:Math.abs(ux)*o.hx+Math.abs(uz)*o.hz,x=o.x+ux*(ext+.7),z=o.z+uz*(ext+.7);
  if(inFort({x,z})!==fin||!spotOK(x,z,.45))continue;let sc=Math.hypot(x-p.x,z-p.z);for(const q of en)if(q!==e&&q.cs&&Math.hypot(q.cs.x-x,q.cs.z-z)<1.4)sc+=9;
  if(sc<bs){bs=sc;best={x,z,o}}}
 if(best){e.cs={x:best.x,z:best.z};e.cvo=best.o}else{e.cs=null;e.cvo=null}}
/* القنّاص بعد ما يطخ أو ينصاب بيركض لمكان جديد قريب */
function snipMove(e){const p=e.g.position;let pick=null;
 for(let i=0;i<16;i++){const a=Math.random()*6.283,r=rnd(5,9),x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;if(!spotOK(x,z,.8)||inFort({x,z})||dd({x,z},P.position)<12)continue;pick={x,z};if(sight(pick,P.position))break}
 if(pick){e.mv=pick;e.mt=4;e.aim=0;laser(e,false);if(!SNMHINT&&dd(p,P.position)<45){SNMHINT=1;if(tipOK('SNMHINT'))toast(tl('🎯 القنّاص عم يغيّر مكانه!','🎯 The sniper is relocating!'))}}}
function enemyAI(dt){AIT+=dt;vestTick(dt);{const q=P.position;if(Math.hypot(q.x-PSTILL.x,q.z-PSTILL.z)>2.5){PSTILL.x=q.x;PSTILL.z=q.z;PSTILL.t=0}else PSTILL.t+=dt}const lr0=breach&&breach.active?breach.m.position:null;
 if(HRS&&!MS.cour&&MS.t>25&&mission>=21)courStart();courIdle(dt);raceTick(dt);
 for(const e of en){if(e.courier){courTick(e,dt);continue}if(e.hvt&&OPS&&OPS.hv&&OPS.hv.run&&!OPS.done&&!OPS.fail&&e.hp>0){opHvtRun(e,dt);continue}const p=e.g.position,dx=P.position.x-p.x,dz=P.position.z-p.z,d=Math.hypot(dx,dz)||1;e.cd-=dt;if(e.stun>0){e.stun-=dt;if(!e.fly)anim(e.g,dt,false);continue}const fl=lr0?null:fireLure(e),lr=lr0||(fl&&fl.p);if(fl&&!e.lured&&Math.hypot(fl.p.x-p.x,fl.p.z-p.z)<(e.kind==='guard'?40:3.6)){e.lured=1;fl.f.n++;MS.lured=(MS.lured||0)+1}
  if(!e.spot&&!(gliderOn()&&P.position.y>6)&&d<(e.kind==='snip'?(WX==='night'||WX==='fog'?22:40):SEER())&&sight(p,P.position,e.wc)){e.spot=1;foeAlert(e)} /* اكتشف مكانك: بيصرّخ وبيخبّر رفقاته */
  /* بيسمع طخّك إذا كنت قريب، وبيحس فيك إذا لزقت فيه */
  if(!e.spot&&(d<4.5||(AIT-PSHOT<.25&&d<(lr0?14:HEARR())))){e.spot=1;foeAlert(e)}
  /* العدو يلي ما حدا خبّره عنك: بيعمل دورية حوالين مكانه بدل ما يعرف وين انت */
  if(!e.spot&&PATROL()&&(e.kind==='field'||e.kind==='rush')&&!lr&&!e.fly){if(patrol(e,dt))continue}
  if(e.spot&&e.kind!=='guard'&&e.kind!=='snip'&&foeNade(e,dt,d))continue;
  const fire=(sp,ac)=>{shoot(p,dx,dz,false,1,ac||.1,e.wc,e.wc?(1.35-p.y-1.35)/d*34:0);if(e.w===2)bul[bul.length-1].m.scale.set(3,3,1.2);e.cd=sp+Math.random();e.g.userData.ft=.06;SND.shot(e.w,near(p)*.6)};
  if(e.kind==='guard'){const q=lr||P.position;turn(e.g,Math.atan2(q.x-p.x,q.z-p.z),8,dt);if(!lr&&d<19&&e.cd<=0&&sight(p,P.position,e.wc))fire(2.2);anim(e.g,dt,false);continue}
  /* حامية المقر تنتظر خلف الباب المغلق */
  if(e.boss&&!e.queen&&!TW&&!TRN&&e.bs!=='snip'&&(e.spot||gate.open)){bossAI(e,dt,d,dx,dz);continue}
  if(e.kind==='yard'&&!gate.open){if(inFort(P.position)&&sight(p,P.position)&&d<20&&e.cd<=0)fire(1.4);turn(e.g,0,6,dt);anim(e.g,dt,false);continue}
  /* القنّاص: ما بيتحرك. إذا شافك بيأشّر بليزر أحمر ثانية وشوي، وإذا ضليت مكشوف بيطخ طلقة قوية. الساتر بيلغي التصويب */
  if(e.kind==='snip'){if(e.lh!=null&&e.hp<e.lh&&!e.mv&&e.hp>0)snipMove(e);e.lh=e.hp;
   if(e.mv){const vx=e.mv.x-p.x,vz=e.mv.z-p.z,l=Math.hypot(vx,vz),ox=p.x,oz=p.z;e.mt-=dt;if(l<.3||e.mt<=0)e.mv=null;else{p.x+=vx/l*3.6*dt;p.z+=vz/l*3.6*dt;push(p,BODY);if(Math.hypot(p.x-ox,p.z-oz)<.01)e.mt-=dt*4;turn(e.g,Math.atan2(vx,vz),10,dt);anim(e.g,dt,false);continue}}
   const see=sight(p,P.position),aim=see&&d<40&&state==='play'&&!P.userData.dying;turn(e.g,Math.atan2(dx,dz),6,dt);
   if(aim&&e.cd<=0){e.aim=(e.aim||0)+dt;if(!SNIPHINT){SNIPHINT=1;if(tipOK('SNIPHINT'))toast('🎯 قنّاص! لما تشوف الليزر الأحمر اختبئ ورا ساتر')}}else e.aim=0;
   laser(e,e.aim>0);
   if(e.aim>=(e.bs==='snip'?.75:1.15)){shoot(p,dx,dz,false,1,.012,null,0);const b=bul[bul.length-1];b.pd=e.bs==='snip'?30:24;b.m.scale.set(1.5,1.5,2.4);e.aim=0;e.cd=e.bs==='snip'?rnd(.7,1.1):rnd(2.2,3.2);e.g.userData.ft=.08;SND.shot(1,near(p)*.95);laser(e,false);if(Math.random()<.6)e.snm=rnd(.4,.9)}
   if(e.snm>0&&(e.snm-=dt)<=0)snipMove(e);
   anim(e.g,dt,true);continue}
  const see=sight(p,P.position),fooled=!!lr&&!(d<7&&see),t=fooled?lr:P.position,cross=gate.open&&inFort(p)!==inFort(t),rush=e.kind==='rush';
  if(see&&!fooled&&!e.cm&&(d<8||(vehNow()&&d<30))&&shout('coming',p))e.cm=1;
  if(rush&&see&&d<22&&!RUSHHINT){RUSHHINT=1;if(tipOK('RUSHHINT'))toast('⚡ مقتحم جاي عليك ركض!')}
  let gx=t.x,gz=t.z;
  if(cross){const out=inFort(p),lined=Math.abs(p.x)<1.5&&Math.abs(p.z-GZ)<3.6;gx=0;gz=GZ+(out===lined?3.4:-3.2)}
  /* تكتيك: بيلتف عليك من الجنب، وإذا اشتبك بيختبي ورا ساتر وبيطلع يطخ، وإذا ما في ساتر بيتحرك عالجنب */
  const tac=!fooled&&!rush&&!cross&&!TW&&!TRN&&p.y<.5&&!e.boss&&!e.shd;let hold=false,crouch=false,strafe=false;if(e.hp0==null){e.hp0=e.hp;e.fk=Math.random()<.55?(Math.random()<.5?1:-1):0}
  if(tac&&see&&d<20){e.ct=(e.ct||0)-dt;if(e.ct<=0){e.ct=rnd(.7,1.1);pickCover(e)}
   if(e.cs){if(Math.hypot(e.cs.x-p.x,e.cs.z-p.z)>.35){gx=e.cs.x;gz=e.cs.z;e.ph='go'}else{hold=true;if(e.ph!=='hide'&&e.ph!=='peek'){e.ph='hide';e.pt=rnd(.5,1);if(!e.cvs){e.cvs=1;shout('cover',p)}}
     if((e.pt-=dt)<=0){if(e.ph==='hide'){e.ph='peek';e.pt=rnd(1.5,2.2);e.cd=Math.min(e.cd,rnd(.2,.4))}else{e.ph='hide';e.pt=rnd(.6,1.1)*(e.hp<e.hp0*.5?1.5:1)}}
     crouch=e.ph==='hide';if(e.ph==='peek')e.cvo.pk=AIT+.2;if(!COVHINT&&d<16){COVHINT=1;if(tipOK('COVHINT'))toast(tl('🧱 العدو عم يتخبّى ورا السواتر · اطخه لما يطلع، أو لفّ عليه','🧱 Enemies hide behind cover · shoot when they pop up, or flank them'))}}}
   else{e.ph=null;strafe=true}}
  else{e.ph=null;e.cs=null;if(tac&&e.fk&&d>11){const ux=dx/d,uz=dz/d;gx=t.x-uz*e.fk*Math.min(9,d*.55);gz=t.z+ux*e.fk*Math.min(9,d*.55)}}
  const mx=gx-p.x,mz=gz-p.z,md=Math.hypot(mx,mz)||1;
  if(strafe&&d<=8.5&&see){const ux=dx/d,uz=dz/d,s=1.6+Math.min(ML(),28)*.05,ox=p.x,oz=p.z,rad=d<5?-.6:d>7.5?.4:0;p.x+=(-uz*e.side+ux*rad)*s*dt;p.z+=(ux*e.side+uz*rad)*s*dt;push(p,BODY);
   if(Math.hypot(p.x-ox,p.z-oz)<s*dt*.4||(e.sw=(e.sw||rnd(1.5,3))-dt)<=0){e.side*=-1;e.sw=rnd(1.5,3)}}
  else if(!hold&&(e.ph==='go'||(fooled?cross||md>2.5:d>(rush?2.2:8)||!see))){const s=(2.2+Math.min(ML(),28)*.15)*(fooled?1.25:1)*(rush?1.75:1),ox=p.x,oz=p.z;let vx=mx/md,vz=mz/md;
   if(e.stuck>0){e.stuck-=dt;const a=vx;vx=-vz*e.side+a*.2;vz=a*e.side+vz*.2}
   p.x+=vx*s*dt;p.z+=vz*s*dt;push(p,BODY);
   if(e.stuck<=0&&Math.hypot(p.x-ox,p.z-oz)<s*dt*.55){e.stuck=rnd(.8,1.8);e.side*=-1}}
  const mvx=p.x-e.g.userData.last?.x,mvz=p.z-e.g.userData.last?.z;
  turn(e.g,(fooled||!(see&&d<20))&&Math.hypot(mvx,mvz)>.005?Math.atan2(mvx,mvz):Math.atan2(dx,dz),12,dt);
  if(rush){if(!fooled&&see&&d<9&&e.cd<=0){for(let k=0;k<3;k++)shoot(p,dx,dz,false,1,.2,e.wc,0);e.cd=1.1+Math.random()*.5;e.g.userData.ft=.06;SND.shot(0,near(p)*.7)}}
  else if(!fooled&&see&&d<20&&e.cd<=0&&!crouch)fire(e.ph==='go'?1.7:e.ph==='peek'?.75:1.4,e.ph==='peek'?.045:d>11?.07:.1);
  anim(e.g,dt,crouch)}}
/* الزعيم: بيلاحقك، بيتحرك عالجنب لما يقرّب، بيطخ رشقات، ولما تنزل صحته للنص بيعصّب (أسرع ورشقات أطول) */
function bossAI(e,dt,d,dx,dz){const p=e.g.position,pp=P.position,see=sight(p,pp),rage=e.hp<(e.hp0||e.hp)*.5,inF=inFort(p),pin=inFort(pp);
 if(rage&&!e.rg){e.rg=1;toast(tl('😡 الزعيم عصّب!','😡 The boss is enraged!'),2200);play('foe_charge',.9)}
 let gx=pp.x,gz=pp.z;const cross=inF!==pin;
 if(cross){if(!gate.open){gx=0;gz=GZ-3.4}else{const lined=Math.abs(p.x)<1.5&&Math.abs(p.z-GZ)<3.6;gx=0;gz=GZ+(inF===lined?3.4:-3.2)}}
 const sp=(rage?3.9:3)*(1+Math.min(ML(),28)*.012),close=see&&!cross&&d<10,ox=p.x,oz=p.z;
 if(close){e.sst=(e.sst||rnd(1,2.2))-dt;if(e.sst<=0){e.sst=rnd(1,2.2);e.side*=-1}const ux=dx/d,uz=dz/d,rad=d<5?-.7:d>8?.5:0;p.x+=(-uz*e.side+ux*rad)*sp*.85*dt;p.z+=(ux*e.side+uz*rad)*sp*.85*dt}
 else{const mx=gx-p.x,mz=gz-p.z,md=Math.hypot(mx,mz)||1;if(md>(cross?.2:1.5)){let vx=mx/md,vz=mz/md;if(e.stuck>0){e.stuck-=dt;const a=vx;vx=-vz*e.side+a*.2;vz=a*e.side+vz*.2}p.x+=vx*sp*dt;p.z+=vz*sp*dt}}
 push(p,BODY);if(!close&&e.stuck<=0&&Math.hypot(p.x-ox,p.z-oz)<sp*dt*.5){e.stuck=rnd(.8,1.6);e.side*=-1}
 const mvx=p.x-(e.g.userData.last?e.g.userData.last.x:p.x),mvz=p.z-(e.g.userData.last?e.g.userData.last.z:p.z);
 turn(e.g,see||Math.hypot(mvx,mvz)<.005?Math.atan2(dx,dz):Math.atan2(mvx,mvz),12,dt);
 if(!e.bn&&see&&d<34&&e.cd<=0&&state==='play'){e.bn=rage?9:6;e.bft=0}
 if(e.bn>0){e.bft-=dt;if(e.bft<=0){shoot(p,dx,dz,false,1,d>14?.05:.08,e.wc,0);bul[bul.length-1].m.scale.set(2.2,2.2,1.4);e.bft=rage?.08:.1;e.bn--;e.g.userData.ft=.06;SND.shot(2,near(p)*.85);if(!e.bn)e.cd=(rage?.35:.6)+Math.random()*.3}}
 anim(e.g,dt,false)}
/* ليزر القنّاص: شريط أحمر رفيع من سلاحه لصدر المقاتل، بيقوى كل ما قرّبت الطلقة */
const LASER_G=new THREE.BoxGeometry(.035,.035,1);
function laser(e,on){if(!on){if(e.laser)e.laser.visible=false;return}
 if(!e.laser){e.laser=new THREE.Mesh(LASER_G,new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.6,depthWrite:false}));e.laser.renderOrder=5;scene.add(e.laser)}
 const a=e.g.position,b=P.position,ax=a.x,ay=a.y+1.05,az=a.z,bx=b.x,by=b.y+1.1,bz=b.z,L=Math.hypot(bx-ax,by-ay,bz-az);
 e.laser.visible=true;e.laser.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);e.laser.scale.z=L;e.laser.lookAt(bx,by,bz);
 const k=Math.min(1,(e.aim||0)/1.15);e.laser.material.opacity=.3+.6*k*(k>.75&&Math.floor(performance.now()/40)%2?0.5:1)}
const faceT=(bg,fg,txt)=>tex(128,(c,s)=>{c.fillStyle=bg;c.fillRect(0,0,s,s);c.strokeStyle=c.fillStyle=fg;c.lineWidth=7;c.beginPath();c.arc(64,64,47,0,7);c.stroke();c.font='bold 66px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,64,68)});
const M_coin=mt(faceT('#e8b923','#8f6608','★')),M_note=mt(faceT('#79b86f','#1f5a2a','$'));
function drop(p,k){const m=new THREE.Group();if(k){cyl(.3,.3,.08,M_gold,0,0,0,m,20).rotation.x=Math.PI/2;[.045,-.045].forEach(z=>{const f=mesh(geo('cf',()=>new THREE.CircleGeometry(.28,20)),M_coin,0,0,z,m);if(z<0)f.rotation.y=Math.PI})}
 else{[0,.09,.18].forEach((y,i)=>bx(.62,.07,.34,0x4c9a52,0,y-.1,0,m).rotation.y=i*.12);bx(.6,.012,.32,M_note,0,.123,0,m).rotation.y=.24;bx(.12,.29,.37,0xe9e2c8,0,-.01,0,m).rotation.y=.12}
 m.position.set(p.x,.5,p.z);scene.add(m);coins.push({m,k})}

/* ===== الواجهة ===== */
function show(t,p,b,f){sty('oad','display','none');sty('oag','display','none');$('breach').style.display='none';$('shop').style.display=$('shopT').style.display='none';$('hero').style.display=$('credit').style.display=state==='menu'?'block':'none';$('jump').style.display='none';$('ot').textContent=t;if(/^</.test(p))$('op').innerHTML=p;else $('op').textContent=p;$('ob').textContent=b;cb=f;$('ov').style.display='flex'}
function hide(){$('ov').style.display='none'}
$('shop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.tab){SHT=b.dataset.tab;SND.pick();renderShop();return}if(b.dataset.w){wardrobeClick(b.dataset.w);return}if(b.dataset.g){vaultClick(b.dataset.g);return}if(b.dataset.m){meleeBuy(b.dataset.m);return}const u=UPS.find(u=>u.k===b.dataset.k);if(!u)return;const c=u.c(U[u.k]||0);
 if(U[u.k]>=u.max)return;if(u.cur==='cash'){if(cash<c)return;cash-=c;LC=cash}else{if(gold<c)return;gold-=c}U[u.k]=(U[u.k]||0)+1;save();if(!play('upgrade',.8))SND.pick();toast('⬆️ '+u.n+' '+'★'.repeat(U[u.k]));hud();renderShop()});
/* ===== CrazyGames SDK v3: إعلانات بمكافأة وبين المراحل. بيشتغل بس على مواقع CrazyGames (أو ?cgmock=1 للتجربة)، وبرّاها ما في ولا إعلان ===== */
/* ===== الإعلانات: على CrazyGames منستعمل الـSDK تبعهم، وعلى موقعنا (أو أي مكان تاني) إعلانات Google للألعاب (AdSense H5 Games).
   ADS_PUB = رقم الناشر من حساب AdSense (ca-pub-…). فاضي = ما في إعلانات على موقعنا. ?adtest بالرابط = إعلانات تجريبية ===== */
const ADS_PUB='';
const CGQ=location.search,CG={on:false,env:'none',S:null,
 host:/crazygames/i.test(location.hostname+' '+document.referrer)||/crazygames_sandbox|cgmock/.test(CGQ),
 async init(){if(!this.host){this.gInit();return}try{
   if(/cgmock/.test(CGQ))window.CrazyGames={SDK:{environment:'local',init:async()=>{},game:{gameplayStart(){},gameplayStop(){},loadingStart(){},loadingStop(){},happytime(){}},
    ad:{requestAd:(t,c)=>{c.adStarted&&c.adStarted();setTimeout(()=>/cgfail/.test(CGQ)?c.adError&&c.adError('mock'):c.adFinished&&c.adFinished(),900)}}}};
   else await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
   const S=window.CrazyGames&&window.CrazyGames.SDK;if(!S)return;await S.init();this.S=S;this.env=S.environment;this.on=S.environment==='crazygames'||S.environment==='local';
   if(this.on)this.call('game','loadingStart')}catch(e){console.warn('CG',e);this.on=false}},
 /* إعلانات Google للألعاب: adBreak بين المراحل، وreward لإعلانات المكافأة */
 gInit(){if(!ADS_PUB||!/^ca-pub-\d+$/.test(ADS_PUB))return;window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS_PUB;
  sc.setAttribute('data-ad-client',ADS_PUB);sc.setAttribute('data-ad-frequency-hint','120s');if(/adtest/.test(CGQ))sc.setAttribute('data-adbreak-test','on');
  sc.onerror=()=>{this.on=false};document.head.appendChild(sc);adConfig({preloadAdBreaks:'on',sound:'on'});this.env='adsense';this.on=true},
 call(m,f){try{const o=this.S&&this.S[m];if(o&&o[f])o[f]()}catch(e){}},
 /* إعلان: بنوقف اللعبة ومنسكّت الصوت، وبعدين منرجّعهن. cb(true) بس إذا الإعلان كمل */
 ad(type,cb){if(this.env==='adsense')return this.gAd(type,cb);if(!this.on||!this.S||!this.S.ad){cb(false);return}let done=false;const end=ok=>{if(done)return;done=true;adPause(false);cb(ok)};
  try{this.S.ad.requestAd(type,{adStarted:()=>adPause(true),adFinished:()=>end(true),adError:()=>end(false)})}catch(e){end(false)}},
 gAd(type,cb){let done=false,ok=false,play=false;const end=v=>{if(done)return;done=true;adPause(false);cb(v)};
  try{if(type==='rewarded')adBreak({type:'reward',name:'reward',beforeAd:()=>{play=true;adPause(true)},afterAd:()=>{play=false;adPause(false)},beforeReward:show=>show(),adViewed:()=>{ok=true},adDismissed:()=>{ok=false},adBreakDone:()=>end(ok)});
   else adBreak({type:'next',name:'level',beforeAd:()=>{play=true;adPause(true)},afterAd:()=>{play=false;adPause(false)},adBreakDone:()=>end(true)})}catch(e){end(false)}
  const tm=()=>{if(done)return;if(play){setTimeout(tm,5000);return}end(type!=='rewarded'&&ok)};setTimeout(tm,15000)}}; /* إذا ما ردّ أبداً: منكمّل اللعبة */
let ADP=false,ADV=null,INV=0;
function adPause(on){if(on===ADP)return;ADP=on;if(on){ADV=master?master.gain.value:null;if(master)master.gain.value=0;if(!IMUS.paused){IMUS.pause();IMUS._ad=1}}
 else{if(master&&ADV!=null)master.gain.value=muted?0:ADV;if(IMUS._ad){IMUS._ad=0;introMusic(true)}last=performance.now()}}
/* ارجع للحياة بعد الموت (مرة وحدة بالمرحلة) */
function revive(){const i=dead.findIndex(d=>d.g===P);if(i>=0)dead.splice(i,1);const u=P.userData;u.dying=false;P.visible=true;P.rotation.set(0,P.rotation.y,0);P.rotation.order='XYZ';P.position.y=Math.max(0,P.position.y);
 u.gun.visible=true;if(u.wear)u.wear.g.visible=true;u.body.position.set(0,0,0);u.body.rotation.set(0,0,0);hp=Math.round(MAXHP()*.6);INV=2.5;MS.revived=1;state='play';hide();hud();CG.call('game','gameplayStart');toast('💪 رجعت! عندك ثانيتين حماية')}
function offerRevive(){if(MS.revived)return;if(gems>=1){const g=$('oag');g.textContent='💎 ارجع للحياة بجوهرة ('+gems+')';g.style.display='block';
  g.onclick=()=>{if(gems<1)return;gems--;save();g.style.display='none';$('oad').style.display='none';revive()}}
 if(!CG.on)return;const b=$('oad');b.textContent='🎬 ارجع للحياة (إعلان)';b.style.display='block';b.onclick=()=>{b.style.display='none';$('oag').style.display='none';CG.ad('rewarded',ok=>ok?revive():toast('⚠️ الإعلان مش متاح هلق'))}}
function offerDouble(c,g){if(!CG.on)return;const b=$('oad');b.textContent='🎬 ضاعف المكافأة (إعلان) +'+c+' 💵 +'+g+' 🪙';b.style.display='block';
 b.onclick=()=>{b.style.display='none';CG.ad('rewarded',ok=>{if(ok){cash+=c;gold+=g;save();hud();offerShop(false);toast('💰 تضاعفت المكافأة!')}else toast('⚠️ الإعلان مش متاح هلق')})}}
CG.init();
/* ===== آخر 15 مرحلة (86–100) بتنفتح بإعلان مكافأة، مرة وحدة لكل مرحلة وللأبد. إذا ما في إعلانات (موقع بلا شبكة إعلانات) بتضل مفتوحة،
   وإذا فشل الإعلان مرتين منفتحها مجاناً لحتى ما يعلق اللاعب ===== */
const AD_LV0=86,AD_LV1=100;let ADU={};try{ADU=JSON.parse(localStorage.getItem('mk_adu')||'{}')||{}}catch(e){ADU={}}
const lvLocked=m=>m>=AD_LV0&&m<=AD_LV1&&!ADU[m]&&CG.on;
function lvUnlock(m){ADU[m]=1;try{localStorage.setItem('mk_adu',JSON.stringify(ADU))}catch(e){}}
function lvGate(m,go,menu){if(!lvLocked(m)){go();return}let fail=0;const prevSt=state;
 const ask=()=>{show('🔒 '+tl('المرحلة ','Level ')+m,'<div class="lvad"><p>'+tl('آخر 15 مرحلة بتنفتح بإعلان قصير.<br>احضر إعلان، وبتنفتح المرحلة '+m+' للأبد.','The last 15 levels unlock with a short ad.<br>Watch one, and level '+m+' stays unlocked for good.')+'</p>'+
   (fail?'<p class="lvf">'+tl('⚠️ الإعلان مش متاح هلق، جرّب كمان مرة','⚠️ No ad available right now, try again')+'</p>':'')+(menu?'<button id="lvback">'+tl('↩️ رجوع','↩️ Back')+'</button>':'')+'</div>',tl('🎬 افتح بإعلان','🎬 Unlock with an ad'),watch);
  const bk=$('lvback');if(bk)bk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hide();state='menu';$('intro').style.display='';intro()})};
 const watch=()=>{$('ob').disabled=true;CG.ad('rewarded',ok=>{$('ob').disabled=false;if(ok){lvUnlock(m);hide();toast('🔓 '+tl('انفتحت المرحلة '+m+'!','Level '+m+' unlocked!'),2600);go();return}
  if(++fail>=2){lvUnlock(m);hide();toast('🔓 '+tl('الإعلان مش متاح، فتحناها إلك مجاناً','No ad available, so it is unlocked for free'),3000);go();return}ask()})};
 ask()}
/* بين المراحل: إذا المرحلة الجاية مقفولة بنطلب إعلان المكافأة بدل الإعلان العادي */
function lvAd(m,go){if(lvLocked(m))lvGate(m,go);else CG.ad('midgame',go)}
$('ob').onclick=()=>{initAudio();$('ob2').style.display='none';cb&&cb()};
$('ob2').onclick=()=>{try{localStorage.removeItem('mk_save')}catch(e){}location.reload()};
$('credit').onclick=()=>$('credit').classList.toggle('open');
$('gear').onclick=e=>{e.stopPropagation();$('gearP').classList.toggle('open')};document.addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('#gear,#gearP'))$('gearP').classList.remove('open')});
let VIB=localStorage.getItem('mk_vib')!=='0';
if(navigator.vibrate){sty('vib','display','');$('vib').classList.toggle('off',!VIB)}
$('vib').onclick=()=>{VIB=!VIB;localStorage.setItem('mk_vib',VIB?'1':'0');$('vib').classList.toggle('off',!VIB);if(VIB)buzz(40);toast(VIB?tl('📳 الاهتزاز شغّال','📳 Vibration on'):tl('📴 الاهتزاز مطفي','📴 Vibration off'));$('vib').blur()};
$('imap').onclick=()=>{initAudio();openLevels()};
$('irec').onclick=()=>{initAudio();$('intro').style.display='none';show('🏆 '+tl('أرقامك القياسية','Your records'),recHTML(),'⬅️ رجوع',()=>{hide();intro()});$('hero').style.display='none'};
$('mapLB').onclick=()=>{$('gearP').classList.remove('open');openLevels()};
$('lmx').onclick=closeLevels;
$('lmb').onclick=e=>{const t=e.target.closest('.lt');if(!t||t.disabled)return;const m=+t.dataset.m;if(m>TOP)return;closeLevels();SND.pick();initAudio();introMusic(false);hide();$('intro').style.display='none';document.body.classList.remove('inmenu');mission=CUR=m;TWCP=0;save();lvGate(m,()=>startMission(),true)};
const QN={auto:['تلقائية','Auto','A'],low:['منخفضة','Low','L'],high:['عالية','High','H']};
function qLabel(){txt('qBl',QN[QM][2])}qLabel();
$('qB').onclick=()=>{QM=QM==='auto'?'low':QM==='low'?'high':'auto';localStorage.setItem('mk_q',QM);applyQ();qLabel();
 toast('🎚️ '+tl('الجودة: ','Quality: ')+tl(QN[QM][0],QN[QM][1])+(QM==='low'?tl(' · أسرع للموبايلات الضعيفة',' · faster on weak phones'):QM==='high'?tl(' · ظلال ودقة كاملة',' · full shadows and resolution'):tl(' · حسب سرعة جهازك',' · adapts to your device')));$('qB').blur()};
$('tutB').onclick=()=>{tutStart();$('gearP').classList.remove('open');toast(tl('🎓 التعليم شغّال: اتبع الإطار الذهبي','🎓 Training on: follow the golden frame'));$('tutB').blur()};
$('tskip').onclick=()=>tutEnd(true);
$('obj').addEventListener('pointerdown',e=>{e.stopPropagation();OBJT=OBJT>0?0:12});
{const mb=$('meleeB');mb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();initAudio();meleePress()});['pointerup','pointercancel','pointerleave'].forEach(n=>mb.addEventListener(n,()=>meleeRelease()))}
$('savebtn').onclick=()=>{save();toast('💾 انحفظت اللعبة. لما ترجع بتكمّل من بداية المرحلة '+mission)};
$('mute').onclick=()=>{muted=!muted;initAudio();if(muted)IMUS.pause();else if($('intro').style.display==='block')introMusic(true);if(master)master.gain.value=muted?0:.7;put('mute',ico(muted?'mute':'sound'));$('mute').blur()};
let tt;/* مدة الرسالة على قد طولها (الطويلة بتضل أكتر لنلحق نقراها)، وفينا نحدد مدة خاصة */
/* النصايح (شو بيعمل الزر، كيف تسوق...) بتطلع مرتين بس على طول، مش كل ما تفتح اللعبة */
let TIPS={};try{TIPS=JSON.parse(localStorage.getItem('mk_tips')||'{}')}catch(e){}
function tipOK(k){if((TIPS[k]||0)>=2)return false;TIPS[k]=(TIPS[k]||0)+1;try{localStorage.setItem('mk_tips',JSON.stringify(TIPS))}catch(e){}return true}
function toast(s,ms){const t=$('toast');if(s.includes('<svg'))t.innerHTML=s;else t.textContent=s;t.style.opacity=1;clearTimeout(tt);const n=s.replace(/<[^>]*>/g,'').length;tt=setTimeout(()=>t.style.opacity=0,ms||Math.min(4500,Math.max(1800,n*45)))}
/* مؤقّت للمراحل يلي شرطها وقت (متل المرحلة 8: أقل من 4 دقايق): عدّ تنازلي، بيصفرّ تحت الدقيقة وبيحمرّ وبينبض بآخر 30 ثانية */
function tmrHud(){const el=$('tmr');if(!el)return;const g=goal(mission),on=!!(g&&g.lim)&&!MS.won&&(state==='play'||state==='fall'||state==='drop');el.style.display=on?'flex':'none';if(!on)return;
 const now=performance.now();if(!(now<el._pt)){el._pt=now+500;const w=$('wp').getBoundingClientRect();if(w.width){el.style.top=Math.round(w.top+(w.height-el.offsetHeight)/2)+'px';el.style.right=Math.round(innerWidth-w.left+6)+'px'}}
 const r=g.lim-MS.t,v=Math.max(0,Math.ceil(r)),txt=Math.floor(v/60)+':'+String(v%60).padStart(2,'0');el.className=r<=0?'out':r<=30?'hot':r<=60?'warn':'';
 const h=(r<=0?'⌛ ':'⏱ ')+'<b>'+txt+'</b>'+(r<=0?' <small>'+tl('خلص الوقت','Time up')+'</small>':'');if(el._h!==h){el._h=h;el.innerHTML=h}
 if(r<=10&&r>0&&v!==el._b){el._b=v;tone(1500,1500,.05,.05,'square')}}
function hud(){if(cash>LC)EARN+=cash-LC;LC=cash;{const v=Math.max(0,Math.ceil(hp)),k=Math.min(100,v/MAXHP()*100);put('hp',ico('heart')+'<i class="hpb'+(k<35?' low':'')+'"><i style="width:'+k+'%"></i>'+(ARMR>0?'<i class="arb" style="width:'+(ARMR*2)+'%"></i>':'')+'</i><b>'+v+'</b>'+(ARMR>0?'🦺':''))}put('cash',ico('cash')+' '+cash);put('gd',ico('coin')+' '+gold);put('lvb',(LANG==='en'?'LV ':'م ')+mission);const hunting=state==='hunt'||state==='brief';
 put('wp',hunting?ico('gem')+' '+gems+' | '+(uv?ico('uv')+' ':'')+ico(tool)+' '+TNAME[tool]:'👹 '+en.filter(e=>e.hp>0).length);tmrHud();if(!hunting){put('fire',ico(typeof JET!=='undefined'&&JET&&JET.on?'launcher':W[wi].ic));put('wname',W[wi].n)}sty('wname','display',state==='play'?'block':'none');
 {const on=state==='play',st=P.userData.st||0;$('stance').style.display=on?'flex':'none';$('bCr').classList.toggle('on',st===1);$('bPr').classList.toggle('on',st===2)}
 const sw=state==='play'&&OWN().length>1;$('swap').style.display=sw?'block':'none';if(sw)put('swap',ico(W[nextW()].ic)+'<b>⇄</b>');
 {const z=state==='play'&&!!W[wi].zoom;sty('scope','display',z?'block':'none');if(!z&&SCOPE)setScope(false)}
 $('cv').style.visibility=covered&&state==='play'?'visible':'hidden';if(!hunting)arm(P,W[wi].slot)}

/* ===== مرحلة البحث عن الجوهرة ===== */
const TOOLS={uv:'🕶️',pick:'⛏️',bomb:'💣',hand:'🧤',key:'🔑',axe:'🪓'};
const TNAME={pick:'المعول',bomb:'القنبلة',hand:'إزالة الركام',key:'المفتاح',axe:'الفأس'};
let tool='pick',uv=false,H=null,useCd=0,bag=[],gems=LG,baseDown=false,boomT=0;
const hg=new THREE.Group();scene.add(hg);
const glow=new THREE.MeshBasicMaterial({color:0x7dffea,fog:false});
/* جوهرة مقطوعة: تاج وقاعدة بأوجه مسطحة */
const M_cut=new THREE.MeshPhongMaterial({color:0x46dcff,emissive:0x0d5c78,specular:0xffffff,shininess:120,flatShading:true,fog:false});
function gemModel(){const g=new THREE.Group();cyl(.3,.55,.24,M_cut,0,.12,0,g,8);cyl(.55,.001,.6,M_cut,0,-.3,0,g,8);return g}
/* رسومات العلامات المتوهجة */
function decal(w,h,paint){const t=tex(128,(c,s)=>{c.clearRect(0,0,s,s);c.fillStyle=c.strokeStyle='#7dffea';c.lineWidth=6;c.lineCap='round';paint(c)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}));m.rotation.x=-Math.PI/2;return m}
const oval=(c,x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
/* طبعة حذاء: نعل أمامي بنقشة، وكعب */
const boot=left=>decal(.48,.9,c=>{c.save();c.scale(1,1);oval(c,64+(left?4:-4),42,27,38);oval(c,64,106,20,19);c.globalCompositeOperation='destination-out';c.lineWidth=5;[18,32,46,60,100,113].forEach(y=>{c.beginPath();c.moveTo(36,y+5);c.lineTo(64,y-3);c.lineTo(92,y+5);c.stroke()});c.restore()});
/* ختم الجوهرة: دائرتان وأشعة وشكل ماسة */
const sigil=size=>decal(size,size,c=>{[58,44].forEach(r=>{c.beginPath();c.arc(64,64,r,0,7);c.stroke()});for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(64+Math.cos(a)*47,64+Math.sin(a)*47);c.lineTo(64+Math.cos(a)*56,64+Math.sin(a)*56);c.stroke()}
 c.beginPath();[[44,45],[84,45],[99,61],[64,99],[29,61]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.beginPath();c.moveTo(29,61);c.lineTo(99,61);c.moveTo(44,45);c.lineTo(64,99);c.lineTo(84,45);c.stroke()});
function place(m,x,y,z){m.position.set(x,y,z);hg.add(m);return m}
/* أدوات يحملها المقاتل */
const held={};
/* لكل أداة: نقطة المسكة (بإحداثياتها)، ميلتها لقدّام، وحجمها بإيد المقاتل */
const TGRIP={pick:[[0,-.13,-.09],-.15],axe:[[0,-.13,-.09],-.15],bomb:[[0,0,.1],0,.55],key:[[0,0,-.12],-.2,.8],stick:[[0,-.12,-.08],.5],sword:[[0,-.12,-.08],.35]};
(function(){const ag=P.userData.ag,mk=n=>{const g=new THREE.Group();g.position.set(.1,.5,.7);g.visible=false;ag.add(g);held[n]=g;return g};
 const haft=g=>{cyl(.04,.05,1,M_wood,0,.15,.15,g).rotation.x=.7;cyl(.058,.058,.26,M_grip,0,-.13,-.09,g).rotation.x=.7};
 const head=g=>{const h=new THREE.Group();h.position.set(0,.5,.45);h.rotation.x=.7;g.add(h);return h};
 let g=mk('pick');haft(g);let h=head(g);bx(.13,.15,.18,M_black,0,0,0,h);
 [1,-1].forEach(d=>{const a=cyl(.045,.065,.28,M_steel,0,-.01,d*.2,h);a.rotation.x=d*(Math.PI/2+.12);const b=cyl(.004,.045,.26,M_steel,0,-.06,d*.45,h);b.rotation.x=d*(Math.PI/2+.38)});
 g=mk('axe');haft(g);h=head(g);bx(.11,.17,.16,M_black,0,0,0,h);bx(.07,.2,.14,M_steel,0,0,.14,h);
 const blade=cyl(.24,.12,.16,M_steel,0,0,.28,h,4);blade.rotation.x=Math.PI/2;blade.scale.x=.16;bx(.035,.34,.025,0xe8eef3,0,0,.365,h);
 g=mk('bomb');sph(.19,M_olive,0,0,.1,g).scale.y=1.2;[-.08,.04].forEach(y=>{const t=mesh(geo('band',()=>new THREE.TorusGeometry(.185,.014,6,18)),M_black,0,y,.1,g);t.rotation.x=Math.PI/2});
 cyl(.07,.08,.1,M_steel,0,.26,.1,g);bx(.05,.24,.03,M_steel,0,.2,.22,g).rotation.x=-.5;mesh(geo('ring',()=>new THREE.TorusGeometry(.06,.012,6,14)),M_gold,.1,.31,.1,g);
 g=mk('key');keyShape(g,M_gold).position.z=.1;
 g=mk('hand');[-.3,.06].forEach((x,i)=>{bx(.15,.09,.17,0xc9761f,x,-.03,.04,g);cyl(.095,.095,.09,M_black,x,-.03,-.09,g).rotation.x=Math.PI/2;[-.05,0,.05].forEach(a=>cyl(.024,.024,.13,0xe09034,x+a,-.03,.18,g).rotation.x=Math.PI/2);cyl(.027,.027,.1,0xe09034,x+(i?-.1:.1),-.03,.08,g).rotation.set(Math.PI/2,0,i?.6:-.6)})})();
(function(){const ag=P.userData.ag,mk=n=>{const g=new THREE.Group();g.position.set(.1,.5,.7);g.visible=false;ag.add(g);held[n]=g;const a=new THREE.Group();a.rotation.x=.7;a.position.set(0,-.12,-.08);g.add(a);return a};
 let a=mk('stick');cyl(.04,.045,1.15,lam(0x4a3220),0,.42,0,a);cyl(.05,.05,.24,M_grip,0,-.02,0,a);cyl(.047,.047,.04,M_steel,0,.98,0,a);
 a=mk('sword');cyl(.032,.034,.24,M_grip,0,0,0,a);bx(.26,.04,.06,M_gold,0,.14,0,a);sph(.04,M_gold,0,-.14,0,a);bx(.07,.92,.018,M_steel,0,.62,0,a);
 const tip=cyl(.001,.05,.12,M_steel,0,1.13,0,a,4);tip.scale.z=.26;bx(.012,.86,.02,0xe8eef3,0,.6,.002,a)})();
function keyShape(par,m){const k=new THREE.Group();par.add(k);const ring=mesh(geo('bow',()=>new THREE.TorusGeometry(.13,.035,8,20)),m,0,0,-.22,k);ring.rotation.x=Math.PI/2;
 cyl(.032,.032,.46,m,0,0,.14,k).rotation.x=Math.PI/2;[[.27,.12],[.35,.08]].forEach(a=>bx(a[1],.04,.05,m,a[1]/2,0,a[0],k));return k}
const goggles=new THREE.Group();goggles.visible=false;P.userData.up.add(goggles);
[-.095,.095].forEach(x=>{cyl(.085,.085,.09,M_black,x,1.07,.29,goggles,12).rotation.x=Math.PI/2;const m=new THREE.Mesh(new THREE.SphereGeometry(.064,12,8),new THREE.MeshBasicMaterial({color:0xb06bff}));m.scale.z=.35;m.position.set(x,1.07,.337);goggles.add(m)});
bx(.05,.03,.05,M_black,0,1.07,.32,goggles);mesh(new THREE.TorusGeometry(.292,.022,6,24),M_black,0,1.07,0,goggles).rotation.x=Math.PI/2;

function setUV(v){uv=v;goggles.visible=v;
 skyCol(v);
 if(H)for(const m of H.marks)m.visible=v&&!H.found;toolUI()}
function setTool(t){if(state!=='hunt')return;if(t==='uv'){setUV(!uv);SND.uv();return}
 if(t==='key'&&!(H&&H.hasKey)){toast('🔑 ما معك مفتاح بعد');return}tool=t;SND.step();toolUI()}
function toolUI(){const on=(state==='hunt'||state==='brief')&&PH.st!=='ext'&&PH.st!=='mid';$('tools').style.display=on?'flex':'none';
 put('fire',ico(on?tool:W[wi].ic));P.userData.gun.visible=!on;if(on){P.userData.hold.forEach((q,k)=>q.visible=k===0);P.userData.w=-1}else arm(P,W[wi].slot);for(const n in held)held[n].visible=on&&n===tool&&!(n==='hand'&&P.userData.sol); /* الكفوف القديمة: المقاتل الحقيقي إلو إيدين */
 for(const b of $('tools').children){const t=b.dataset.t;b.className=(t==='uv'?uv:t===tool)?'on':'';b.style.opacity=t==='key'&&!(H&&H.hasKey)?.35:1}}
function spot(){let x,z,i=0;do{x=rnd(-34,34);z=rnd(-34,32)}while((!free(x,z,1.8)||dd({x,z},P.position)<14)&&++i<400);return{x,z}}
const where=p=>(p.z<-8?'الشمالية':p.z>12?'الجنوبية':'الوسطى')+(p.x<-8?' من جهة اليسار':p.x>8?' من جهة اليمين':' قرب الطريق');
function mark(m){m.visible=false;H.marks.push(m);return m}
function pile(x,z){const g=new THREE.Group();for(let i=0;i<14;i++){const m=bx(rnd(.4,1),rnd(.25,.6),rnd(.4,1),i%4?M_conc:M_wood,rnd(-.9,.9),rnd(.1,.5),rnd(-.9,.9),g);m.rotation.set(rnd(-.5,.5),rnd(0,3),rnd(-.5,.5))}g.position.set(x,0,z);hg.add(g);return g}
function chestModel(x,z){const g=new THREE.Group();bx(1.5,.8,1,M_wood,0,.4,0,g);const lid=new THREE.Group();lid.position.set(0,.8,-.5);g.add(lid);bx(1.55,.28,1.05,M_wood,0,.14,.5,lid);
 [-.55,.55].forEach(a=>{bx(.12,.84,1.04,0x33363a,a,.4,0,g);bx(.12,.3,1.08,0x33363a,a,.14,.5,lid)});bx(.26,.3,.08,0xe8b923,0,.65,.53,g);g.position.set(x,0,z);hg.add(g);return{g,lid}}

function prepareHunt(){
 if(!bag.length)bag=['dirt','rock','rubble','chest','tree'].sort(()=>Math.random()-.5);
 const vrocks=rocks.filter(k=>k.m.visible&&cov.includes(k.c)); /* بس الصخور الظاهرة: بعض المراحل بتخبّي صخور تحت بناياتها */
 let type=bag.pop();if(TU&&TU.on&&mission===1){const i=bag.indexOf('rubble');if(type!=='rubble'&&i>=0){bag[i]=type}type='rubble'} /* أول مرة مع التعليم: أسهل بحث (الركام جنب القاعدة) */if(type==='rock'&&!vrocks.length)type='dirt';if(type==='tree'&&!trees.some(t=>t.g.visible&&Math.abs(t.x)<40&&Math.abs(t.z)<40))type='chest';
 H={type,marks:[],time:0,hits:0,found:false,hasKey:false,bomb:null,fall:null,t:0,beep:0,piles:[],holes:0};
 let clue;
 if(type==='dirt'){H.p=spot();tool='pick';clue='الجوهرة مدفونة تحت التراب.\nكاشف المعادن شغّال: كل ما صفّر أسرع كنت أقرب.\nاحفر بالمعول ⛏️'}
 if(type==='rock'){const k=vrocks[Math.floor(Math.random()*vrocks.length)];H.target=k;H.p={x:k.x,z:k.z};tool='bomb';
  const y=k.s*1.75+.15;mark(place(sigil(Math.max(1.4,k.s*1.3)),k.x,y,k.z));
  clue='الجوهرة محبوسة بقلب صخرة بالمنطقة '+where(H.p)+'.\nالنظارة 🕶️ بتكشف علامتها، والقنبلة 💣 بتفجرها.\nابتعد قبل الانفجار!'}
 if(type==='rubble'){const at=[[-6,-26],[6,-25],[-4,-35],[6,-35]];const win=Math.floor(Math.random()*4);
  H.piles=at.map((a,i)=>({x:a[0],z:a[1],g:pile(a[0],a[1]),n:0,gem:i===win}));H.p=H.piles[win];tool='hand';
  for(let i=1;i<=12;i++){const t=i/13,x=H.p.x*t+(i%2?.3:-.3),z=-14+(H.p.z+14)*t,m=mark(place(boot(i%2),x,.07,z));m.rotation.z=Math.atan2(-H.p.x,-(H.p.z+14))}
  clue='الجوهرة تحت أنقاض القاعدة.\nالنظارة 🕶️ بتبيّن آثار أقدام متوهجة.\nأزل الركام 🧤'}
 if(type==='chest'){H.p=spot();H.chest=chestModel(H.p.x,H.p.z);H.chestCov={x:H.p.x,z:H.p.z,hx:.8,hz:.55,low:true};cov.push(H.chestCov);
  let k,i=0;do{k=spot()}while(dd(k,H.p)<15&&++i<50);H.keyPos=k;tool='hand';
  const kk=keyShape(hg,glow);kk.position.set(k.x,.5,k.z);kk.scale.setScalar(2.2);
  H.keyMarks=[mark(place(sigil(1.5),k.x,.08,k.z)),mark(kk),mark(bx(.05,3,.05,glow,k.x,2.4,k.z,hg))];
  clue='الجوهرة بصندوق مقفول بالمنطقة '+where(H.p)+'.\nالمفتاح بالمنطقة '+where(k)+' وما بيبين إلا بالنظارة 🕶️\nبعدها افتح الصندوق بالمفتاح 🔑'}
 if(type==='tree'){const list=trees.filter(t=>t.g.visible&&Math.abs(t.x)<40&&Math.abs(t.z)<40),k=list[Math.floor(Math.random()*list.length)];H.target=k;H.p={x:k.x,z:k.z};tool='axe';
  mark(place(sigil(2.4),k.x,.09,k.z));mark(cyl(.45,.45,.18,glow,k.x,1.1,k.z,hg));
  clue='الجوهرة مخبأة بجذع شجرة بالمنطقة '+where(H.p)+'.\nعلامتها السرية بتبين بالنظارة 🕶️ بس.\nاقطع الشجرة بالفأس 🪓'}
 H.clue=clue}
function startHunt(){carOut(true);gliderOut(true);jetGround();tankOut(true);boatOut(true);if(heliOn()){HELI.alt=0;heliOut(true);HELI.m.position.y=1.25}state='brief';P.userData.st=0;openGate(true);if(breach){scene.remove(breach.m);breach=null}breachUI();fb=false;covered=false;shotT=9;useCd=.6;P.userData.ft=0;
 for(const b of bul)scene.remove(b.m);for(const c of crates)scene.remove(c.m);bul.length=crates.length=0;
 prepareHunt();txt('side','');sty('mapB','display','none');$('on').textContent='💎 '+H.clue.split('\n').join(' · ');$('bf').style.width='0%';toolUI();hud();SND.pick();
 show('💎 مهمة الجوهرة',H.clue,'ابدأ البحث',()=>{state='hunt';hide();OBJT=14})} /* التلميح كامل فوق أول 14 ثانية، وبعدين بكبسة عليه */
function resetHunt(){if(H&&H.chestCov){const i=cov.indexOf(H.chestCov);if(i>=0)cov.splice(i,1)}
 H=null;baseDown=false;boomT=0;while(hg.children.length)hg.remove(hg.children[0]);
 for(const o of [...rocks,...trees]){const m=o.m||o.g;m.visible=true;m.rotation.x=0;m.rotation.z=0;if(!cov.includes(o.c))cov.push(o.c)}
 if(!cov.includes(BASE_COV))cov.push(BASE_COV);setUV(false)}
function reveal(x,z,y){if(H.found)return;H.found=true;H.t=0;H.gem=place(gemModel(),x,y||.6,z);
 for(const m of H.marks)m.visible=false;SND.gem();spark(x,1,z,0x9ff6ff,24,4,1,.8);toast('💎 لقيت الجوهرة!')}
function say(s){toast(s)}
function huntMove(dt,moving){huntUpdate(dt,moving);medUpdate(dt);if(P.userData.step)SND.step();
 for(let i=coins.length-1;i>=0;i--){const c=coins[i];c.m.rotation.y+=dt*4;if(dd(c.m.position,P.position)<1.6){c.k?gold++:cash+=10;SND.pick();scene.remove(c.m);coins.splice(i,1)}}}
/* استخدام الأداة المختارة */
function use(){const p=P.position;useCd=.55;H.swing=.35;
 const nearT=(o,r)=>dd(p,o)<r,face=o=>{P.rotation.y=Math.atan2(o.x-p.x,o.z-p.z)};
 const fx0=p.x+Math.sin(P.rotation.y)*1,fz0=p.z+Math.cos(P.rotation.y)*1;
 if(tool==='bomb'){if(H.bomb){useCd=.2;return}const m=new THREE.Group();sph(.27,M_olive,0,.3,0,m).scale.y=1.2;cyl(.09,.1,.14,M_steel,0,.64,0,m);bx(.06,.3,.04,M_steel,.17,.52,0,m).rotation.z=.5;const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:0xff5522}));f.position.y=.76;m.add(f);
  /* توضع القنبلة عند قدمي المقاتل */
  m.position.set(p.x,0,p.z);hg.add(m);H.bomb={m,f,t:2.5,tick:0};say('💣 ابتعد! الانفجار بعد ثانيتين ونص');return}
 if(tool==='pick'){SND.dig();spark(fx0,.2,fz0,0x7a5a34,9,3,.5,.9);
  if(H.type==='dirt'&&nearT(H.p,2.1)){face(H.p);H.hits++;flat0(H.p.x,H.p.z,.4+H.hits*.2);if(H.hits>=4)reveal(H.p.x,H.p.z);else say('⛏️ في شي تحت التراب... '+H.hits+'/4')}
  else{if(H.holes<12){H.holes++;flat0(fx0,fz0,.35)}say('ما في شي هون')}return}
 if(tool==='axe'){const t=trees.filter(t=>t.g.visible&&dd(p,t)<2).sort((a,b)=>dd(p,a)-dd(p,b))[0];if(!t){say('🪓 قرّب من جذع شجرة');return}face(t);SND.chop();spark(t.x,1.2,t.z,0xc99a5a,9,3,.5,.8);
  if(H.fall)return;t.hits=(H.chop===t?t.hits:0)+1;H.chop=t;
  if(H.type==='tree'&&t===H.target){if(t.hits>=5){H.fall={t,time:0};SND.fall()}else say('🪓 '+t.hits+'/5')}else if(t.hits===3)say('هالشجرة فاضية');return}
 if(tool==='hand'){const q=H.piles.find(q=>q.g.visible&&dd(p,q)<2.6);
  if(q){face(q);q.n++;SND.rubble();spark(q.x,.6,q.z,0x9a988f,10,3,.6,1);q.g.scale.setScalar(1-q.n*.22);
   if(q.n>=3){q.g.visible=false;q.gem?reveal(q.x,q.z):say('ما في شي تحت هالركام')}return}
  if(H.type==='chest'&&nearT(H.p,2.4)){say('🔒 الصندوق مقفول، بدك المفتاح');return}say('🧤 ما في ركام قريب');return}
 if(tool==='key'){if(H.type==='chest'&&nearT(H.p,2.4)){face(H.p);SND.unlock();H.chest.lid.rotation.x=-1.9;reveal(H.p.x,H.p.z,1.1)}else say('🔑 قرّب من الصندوق')}}
function flat0(x,z,r){const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),lam(0x2e2012));m.rotation.x=-Math.PI/2;m.position.set(x,.05+Math.random()*.01,z);hg.add(m)}
function explode(){const b=H.bomb,p=b.m.position;hg.remove(b.m);H.bomb=null;SND.boom();blast3d(p.x,.8,p.z,1.1);
 if(dd(p,P.position)<3.5){hp=Math.max(1,hp-25);SND.hurt();say('💥 كنت قريب كتير! −25 صحة')}
 for(const k of rocks){if(!k.m.visible||dd(p,k)>k.c.r+2.2)continue;k.m.visible=false;const i=cov.indexOf(k.c);if(i>=0)cov.splice(i,1);spark(k.x,1,k.z,0x75756c,26,7,1.1,2.5);
  if(H.type==='rock'&&k===H.target)reveal(k.x,k.z);else say('هالصخرة فاضية')}
 if(H.type==='rock'&&!H.found&&!H.target.m.visible)reveal(H.target.x,H.target.z)} /* احتياط: إذا صخرة الجوهرة اختفت بأي طريقة، الجوهرة بتطلع مكانها */
function huntUpdate(dt,moving){H.time+=dt;useCd-=dt;
 if(!H.found&&(fb||K[' ']||K.e)&&useCd<=0)use();
 anim(P,dt,false);
 if(H.swing>0){H.swing-=dt;const s=Math.sin((1-H.swing/.35)*Math.PI);P.userData.arms.rotation.x=tool==='pick'||tool==='axe'?-1.2*s:.35*s}
 if(H.bomb){const b=H.bomb;b.t-=dt;b.tick-=dt;b.f.visible=Math.floor(b.t*8)%2===0;if(b.tick<=0){SND.tick();b.tick=Math.max(.12,b.t*.22)}if(b.t<=0)explode()}
 if(H.fall){const f=H.fall;f.time+=dt;f.t.g.rotation.z=Math.min(1,f.time*f.time*.8)*1.5;f.t.mat.opacity=1;
  if(f.time>1.25){f.t.g.visible=false;const i=cov.indexOf(f.t.c);if(i>=0)cov.splice(i,1);H.fall=null;SND.boom();reveal(f.t.x,f.t.z)}}
 let signal=0;
 if(H.type==='dirt'&&!H.found){const d=dd(P.position,H.p);signal=Math.max(0,1-d/40);H.beep-=dt;if(H.beep<=0){SND.beep(600+signal*900);H.beep=d<2.1?.1:Math.min(1.5,.12+d*.04)}
  $('on').textContent=d<2.1?'📡 الإشارة بأقصاها: احفر هون!':'📡 قوة الإشارة'}
 if(H.type==='chest'&&!H.hasKey&&uv&&dd(P.position,H.keyPos)<1.6){H.hasKey=true;for(const m of H.keyMarks){m.visible=false;H.marks.splice(H.marks.indexOf(m),1);hg.remove(m)}tool='key';SND.pick();say('🔑 لقيت المفتاح!');toolUI()}
 if(H.found){H.t+=dt;const g=H.gem;g.rotation.y+=dt*3;g.position.y=Math.min(3,g.position.y+dt*1.4);if(Math.random()<dt*10)spark(g.position.x,g.position.y,g.position.z,0xd8fbff,3,2,.6,.5);
  $('on').textContent='💎 تم إيجاد الجوهرة';if(H.t>2.2){if(PH.ext&&PH.st!=='ext'&&PH.st!=='fin'){phExtract()}else{state='won';win()}}}
 $('bf').style.width=(H.found?100:signal*100)+'%'}

/* ===== المراحل: كل مرحلة مقاتل جديد، مواقع أكتر برّا القلعة، وخطر أكبر ===== */
const LV=[
 {f:'جندي الإنزال',camps:0,tur:0,mines:0,boss:0,start:0,news:'اخترق القلعة ودمّر القاعدة'},
 {f:'المتسلل',camps:1,tur:1,mines:0,boss:0,start:1,news:'🏕️ موقع عدو برّا القلعة فيه مخزن ذخيرة\n🗼 برج رشاش فوق السور\n🔫 بتبدأ بالرشاش'},
 {f:'المقاتل الملثّم',camps:2,tur:1,mines:6,boss:0,start:1,news:'🏕️ موقعين برّا القلعة\n💣 ألغام مدفونة بالأرض (انتبه للضو الأحمر)'},
 {f:'الكوماندوز',camps:3,tur:2,mines:9,boss:0,start:2,news:'🏕️ تلت مواقع\n🗼 برجين رشاش\n💣 ألغام أكتر\n🚀 بتبدأ بالقاذف'},
 {f:'قائد النخبة',camps:4,tur:4,mines:12,boss:1,start:2,news:'🏕️ أربع مواقع\n🗼 رشاش عكل برج\n☠️ زعيم مدرّع جوا القلعة'},
 {f:'حارس الساحل',th:'coast',camps:2,tur:2,mines:8,boss:0,start:1,news:'🏖️ قلعة على شط البحر\n🌴 نخل وكثبان رمل\n🏕️ موقعين و🗼 برجين'},
 {f:'صياد الجبال',th:'mountain',camps:3,tur:2,mines:10,boss:0,start:2,news:'⛰️ بين الجبال التلجية\n🪨 صخور كبيرة تتخبى وراها\n🏕️ تلت مواقع'},
 {f:'مقاتل الشوارع',th:'city',camps:3,tur:4,mines:10,boss:1,start:2,news:'🏙️ حرب شوارع بالمدينة\n🏚️ بنايات مهدّمة وسيارات محروقة\n☠️ زعيم مدرّع'},
 {f:'قائد المستعمرة',th:'colony',camps:4,tur:4,mines:14,boss:1,start:2,news:'🏜️ مستعمرة بالصحرا\n🛰️ قباب ووحدات سكن وبرج اتصالات\n🏕️ أربع مواقع و☠️ زعيم'},
 /* مراحل الحيوانات: المقاتل حيوان واقف على إجرين */
 {f:'القط المقاتل',th:'forest',camps:4,tur:4,mines:14,boss:1,start:2,news:'🐱 بلّشت مراحل الحيوانات!\n🌲 رجعة عالغابة بس أصعب\n🏕️ أربع مواقع و☠️ زعيم'},
 {f:'الدب المحارب',th:'mountain',camps:4,tur:4,mines:16,boss:1,start:2,news:'🐻 الدب نازل عالجبال\n💣 ألغام أكتر\n☠️ زعيم مدرّع'},
 {f:'الذئب الرمادي',th:'city',camps:4,tur:4,mines:16,boss:1,start:2,news:'🐺 الذئب بيصطاد بالمدينة\n🗼 أبراج بكل زاوية\n☠️ زعيم مدرّع'},
 {f:'ملك الأسود',th:'colony',camps:4,tur:4,mines:18,boss:1,start:2,news:'🦁 المرحلة الملكية بالصحرا\n💣 أكتر ألغام\n☠️ الزعيم الأخير'},
 {f:'صيّاد الأبراج',th:'tower',tower:1,camps:0,tur:0,mines:0,boss:0,start:2,news:'🏢 عمارة مهجورة من 12 طابق\n🪜 نظّف كل طابق لتنفتح الدرج\n☠️ الزعيم والجوهرة عالسطح\n💾 نقاط حفظ بالطابق 5 و 9'},
 /* المراحل 15+: قدرات جديدة (سيارة، ...)، وكل قدرة بتضل بالمراحل اللي بعدها */
 {f:'سائق الشاحنة',th:'colony',camps:4,tur:4,mines:16,boss:1,start:2,news:'🚚 قدرة جديدة: شاحنة عسكرية!\n🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون\n💥 ادعس الأعداء، والشاحنة بتحميك من نص الطلقات\n💣 انتبه: الألغام بتضرب الشاحنة\n🚪 اضرب باب القاعدة بسرعة لتكسره وتقتحم'},
 {f:'الغطّاس',th:'coast',camps:3,tur:3,mines:12,boss:1,start:2,pier:1,news:'🏊 قدرة جديدة: السباحة!\n🌊 فوت عالبحر واسبح، بس ما فيك تطخ وإنت بالمي\n🛳️ رصيف عدو بالبحر شرق القلعة، فيه مخزن ذخيرة'},
 {f:'طيّار الهليكوبتر',th:'mountain',camps:4,tur:4,mines:14,boss:1,start:2,far:1,news:'🚁 قدرة جديدة: هليكوبتر!\n🗺️ طير فوق الخريطة وانزل قرب مواقع العدو\n🏕️ أربع مخازن ذخيرة بعيدة بأطراف الخريطة'},
 {f:'صقر الجو',th:'city',camps:4,tur:4,mines:10,boss:1,start:2,far:1,ehel:2,news:'✈️ قدرة جديدة: طيارة F-14!\n🚀 بتطير بسرعة وبتطلق صواريخ عالأهداف\n🚁 هليكوبترات عدو سودا بتلاحقك · 🪂 بتقفز بالمظلة وين ما بدك'},
 {f:'قائد الدبابة',th:'colony',camps:4,tur:4,mines:14,boss:1,start:2,news:'🛡️ قدرة جديدة: دبابة T-72!\n💥 مدفعها بيهد الأبراج والمخازن بضربة أو تنتين\n🔫 رصاص العدو ما بيأثّر فيها كتير، بس انتبه من الألغام'},
 {f:'قبطان البحر',th:'coast',camps:2,tur:2,mines:6,boss:1,start:2,naval:1,news:'🚤 قدرة جديدة: زورق سريع!\n🌊 سوق بالبحر وطخ وإنت سايق\n🚢 تلات زوارق عدو وبارجة حربية بتقصفك من البحر'}];
/* ===== مولّد المراحل 21–100: 8 فصول جديدة، كل فصل 10 مراحل؛ المهمة والمركبات والصعوبة بتتغيّر من مرحلة لمرحلة، وآخر مرحلة بكل فصل زعيم ===== */
const tl=(a,e)=>LANG==='en'?e:a;
const CHAP={3:['الصحرا الحمرا','The Red Desert','colony'],4:['غابة الظلال','The Shadow Forest','forest'],5:['قمم التلج','The Snow Peaks','mountain'],6:['المدينة الكبيرة','The Big City','city'],
 7:['جزر النار','The Fire Islands','coast'],8:['القاعدة السرية','The Secret Base','colony'],9:['العاصفة','The Storm','mountain'],10:['المعركة الأخيرة','The Final Battle','city']};
const chapOf=m=>Math.floor((m-1)/10)+1;
(function(){const RK=[['عريف','Corporal'],['رقيب','Sergeant'],['ملازم','Lieutenant'],['نقيب','Captain'],['رائد','Major'],['مقدّم','Lt. Colonel'],['عقيد','Colonel'],['عميد','Brigadier'],['لواء','General'],['زعيم','Warlord']];
 const TH=['forest','coast','mountain','city','colony'],TY=['depots','rescue','kills','defend','boss','heli','sabotage','convoy','nohit','final'];
 const VS=['car','heli','tank','jet','car tank','heli','tank','car heli','jet','heli jet'],VS2=['glider','heli','tank','glider jet','car','glider','tank heli','car glider','jet','glider heli'],VE={horse:'🐎',car:'🚙',heli:'🚁',jet:'✈️',tank:'🛡️',boat:'🚤',glider:'🪁'};
 const kills=()=>Object.values(MS.k).reduce((a,b)=>a+b,0);
 for(let m=21;m<=100;m++){const c=chapOf(m),i=(m-1)%10,d=(m-21)/79,C=CHAP[c];
  const th=i%2===0||i===9?C[2]:TH[(m*2+c)%5];let ty=TY[i];if(i===0&&c%2)ty='towers';if(i===2&&c%2===0)ty='speed';if(th==='coast'&&(i===3||i===7))ty='naval';if(i===6&&(c===3||c===8))ty='train';if(c>=5&&i===2)ty='stealth';if(c>=5&&i===5)ty='hvt'; /* من المرحلة 41: مهمات جديدة بدل «اقتل 15» و«أسقط الهليكوبترات» */
  let veh=(m>=31?VS2:VS)[(i+c)%10];if(m===31)veh='glider'; /* كل مرحلة وسيلة أو تنتين بس */
  if(ty==='naval')veh='boat '+veh.split(' ')[0];if(ty==='train')veh='';else if((th==='forest'||th==='mountain')&&!veh.includes(' '))veh+=' horse';
  const L={f:m===100?tl('بطل الأبطال','Hero of Heroes'):tl(RK[i][0]+' '+C[0],RK[i][1]+' of '+C[1]),th,camps:Math.min(4,2+(m+c)%3),tur:Math.min(4,2+Math.floor(d*2)+(i%2)),mines:8+Math.floor(d*12),
   boss:['boss','nohit','final'].includes(ty)||i%3===0?1:0,start:2,extra:2+Math.floor(d*8)+(i===9?4:0),veh,gen:1};if(ty==='train')Object.assign(L,{train:1,camps:0,tur:0,mines:0,boss:0,extra:0,far:0});
  if(ty==='heli')L.ehel=2;if(ty==='final'){L.ehel=m===100?4:3;if(m<100)L.cboss=1}if(ty==='naval'){L.naval=1;L.camps=2}if(['rescue','defend','sabotage','convoy','stealth','hvt'].includes(ty))L.op=ty;if(ty==='depots'&&i>=5)L.far=1;
  let g;const K=15+Math.floor(d*20),T=Math.max(4,7-Math.floor(d*3));
  if(ty==='depots')g={t:tl('دمّر كل مخازن الذخيرة 🏕️','Destroy every ammo depot 🏕️'),n:()=>Math.max(1,camps.length),v:()=>camps.filter(c=>c.down).length};
  else if(ty==='towers')g={t:tl('دمّر كل الأبراج والمخازن 🛡️','Destroy every tower and depot 🛡️'),n:()=>Math.max(1,turrets.length+camps.length),v:()=>turrets.filter(t=>t.down).length+camps.filter(c=>c.down).length};
  else if(ty==='kills')g={t:tl('اقتل '+K+' عدو 🎯','Kill '+K+' enemies 🎯'),n:K,v:kills};
  else if(ty==='speed')g={t:tl('خلّص المرحلة بأقل من '+T+' دقايق ⏱️','Finish the level in under '+T+' minutes ⏱️'),n:1,v:()=>MS.won&&MS.t<T*60?1:0};
  else if(ty==='boss')g={t:tl('اقتل الزعيم المدرّع ☠️','Kill the armored boss ☠️'),n:1,v:()=>MS.boss};
  else if(ty==='nohit')g={t:tl('اقتل الزعيم بدون ما تنزل صحتك تحت النص','Kill the boss without dropping below half health'),n:1,v:()=>MS.boss&&MS.minHp>=.5?1:0};
  else if(ty==='rescue')g={t:tl('حرّر الرهائن التلاتة ورجّعهم لنقطة الإنزال 🧑‍🤝‍🧑','Free the 3 hostages and bring them to the drop zone 🧑‍🤝‍🧑'),n:3,v:()=>MS.resc||0};
  else if(ty==='defend')g={t:tl('دافع عن محطة الاتصال لحد ما يخلص الهجوم 📡','Defend the radio station until the attack ends 📡'),n:1,v:()=>MS.defd||0};
  else if(ty==='sabotage')g={t:tl('فخّخ الأهداف التلاتة واهرب قبل الانفجار 💣','Rig the 3 targets and get away before they blow 💣'),n:3,v:()=>MS.sabo||0};
  else if(ty==='convoy')g={t:tl('رافق شاحنة الإمدادات لحد ما توصل بأمان 🚚','Escort the supply truck until it arrives safely 🚚'),n:1,v:()=>MS.conv||0};
  else if(ty==='stealth')g={t:tl('تسلّل واسرق ملفين سرّيين بلا ما يشوفك حراسهن 🥷','Sneak in and steal 2 secret files without their guards seeing you 🥷'),n:2,v:()=>Math.min(2,MS.stl||0)};
  else if(ty==='hvt')g={t:tl('اقتل القائد الهربان قبل ما يوصل لسيارتو 🎖️','Kill the fleeing commander before he reaches his car 🎖️'),n:1,v:()=>MS.hvt||0};
  else if(ty==='heli')g={t:tl('أسقط هليكوبترات العدو 🚁','Shoot down the enemy helicopters 🚁'),n:2,v:()=>Math.min(2,MS.ehk||0)};
  else if(ty==='train')g={t:tl('وقّف قطار العدو قبل ما يوصل الجسر 🚆🌉','Stop the enemy train before it reaches the bridge 🚆🌉'),n:1,v:()=>MS.train?1:0,lim:c===3?240:210};
  else if(ty==='naval')g={t:tl('غرّق زوارق العدو التلاتة والبارجة 🚢','Sink the three enemy boats and the battleship 🚢'),n:4,v:()=>Math.min(3,MS.ribk||0)+(MS.ship?1:0)};
  else {const h=L.ehel;g={t:tl('زعيم القيادة: اقتل الزعيم وأسقط '+h+' هليكوبترات ☠️🚁','Chapter boss: kill the boss and down '+h+' helicopters ☠️🚁'),n:1+h,v:()=>(MS.boss?1:0)+Math.min(h,MS.ehk||0)}}
  const vs=veh.split(' ').map(k=>VE[k]).join(' ');
  L.news=(i===0?tl('📖 الجبهة '+c+': '+C[0]+'\n','📖 Chapter '+c+': '+C[1]+'\n'):'')+'🎯 '+g.t+'\n'+(vs?tl('🚘 المركبات: ','🚘 Vehicles: ')+vs:tl('🚆 قطار عدو ماشي بالصحرا: نطّ عليه ووقّفه','🚆 An enemy train crossing the desert: board it and stop it'))+(L.ehel?tl('\n🚁 هليكوبترات عدو بالجو','\n🚁 Enemy helicopters overhead'):'')+(L.boss?tl('\n☠️ زعيم مدرّع','\n☠️ Armored boss'):'')+(m===100?tl('\n👑 المرحلة الأخيرة!','\n👑 The final level!'):'');
  if(m===31)L.news+=tl('\n🪁 قدرة جديدة: طيارة شراعية! اطلع عالبرج وطير بصمت، الهوا الأبيض بيرفعك، وسقّط قنابل عالعدو','\n🪁 New: a hang glider! Launch from the tower and fly silently, white rising air lifts you, drop bombs on the enemy');
  if(L.cboss)L.news+=tl('\n💀 زعيم القيادة: قنابل، تعزيزات، وبيعصّب لما يتصاوب','\n💀 Chapter boss: grenades, reinforcements, and rage when wounded');
  LV.push(L);GOALS[m-1]=g}})();
/* الصعوبة: لحد المرحلة 20 متل ما هي، وبعدها بتطلع أبطأ (ما بيصير العدو أسرع من البرق بالمرحلة 100) */
Object.assign(LV[99],{f:tl('الروبوت الذهبي','The Golden Robot'),th:'moon',camps:3,tur:4,mines:8,boss:1,start:2,extra:8,veh:'',ehel:3,queen:1,far:0,naval:0,
 news:tl('🌕 المرحلة الأخيرة: على القمر!\n🤖 إنت روبوت ذهبي ضد غزو فضائي\n🪶 جاذبية خفيفة: نطّتك أعلى بكتير\n🛸 صحون طايرة بتطخ ليزر\n👑 ملكة الفضائيين بتستناك','🌕 The final level: on the Moon!\n🤖 You are a golden robot against an alien invasion\n🪶 Low gravity: you jump much higher\n🛸 Flying saucers shoot lasers\n👑 The Alien Queen awaits')});
GOALS[99]={t:tl('اقتل ملكة الفضائيين وأسقط الصحون الطايرة التلاتة 👑🛸','Kill the Alien Queen and down the three flying saucers 👑🛸'),n:4,v:()=>(MS.boss?1:0)+Math.min(3,MS.ehk||0)};
const ML=()=>mission<=20?mission:20+(mission-20)*.35;
const vehOK=(k,min)=>!isTower()&&!isTrain()&&mission>=min&&(!lvl().gen||(lvl().veh||'').split(' ').includes(k));
const lvl=m=>{m=m||mission;const L=LV[Math.min(m,LV.length)-1];return L.tower&&m>LV.length?LV[LV.length-2]:L};
const CAMP_SPOTS=[[-34,-32],[32,-30],[-38,12],[34,14]],TOWERS=[[-13,GZ],[13,GZ],[-13,-43],[13,-43]];
let camps=[],turrets=[],mines=[];
const M_red=new THREE.MeshBasicMaterial({color:0xff2a1a});
/* مخابئ تموين بالأطراف البعيدة: أكياس رمل، كيس دم وصندوق ذهب، مكافأة لمين بيستكشف */
let caches=[];
function buildCache(){let x=0,z=0,ok=false;for(let i=0;i<200&&!ok;i++){const a=rnd(0,TAU),d=rnd(56,70);x=Math.sin(a)*d;z=Math.cos(a)*d;ok=free(x,z,4)&&!cov.some(o=>inside(o,x,z,3.5))&&!(curTh==='coast'&&(x>44||z>44))&&caches.every(c=>Math.hypot(c.x-x,c.z-z)>30)}
 if(!ok)return null;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);scene.add(g);const cv=[],ry=g.rotation.y,cs=Math.cos(ry),sn=Math.sin(ry);
 for(const [ox,oz,vert] of [[0,-2.4,0],[-2.4,0,1],[2.4,0,1]]){for(let row=0;row<3;row++){const n=4-(row%2);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85,m=mesh(bagG,row%2?0xa8946a:0x998660,ox+(vert?0:o),.2+row*.3,oz+(vert?o:0),g);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
  const wx=x+ox*cs+oz*sn,wz=z-ox*sn+oz*cs,w=vert?.8:3.4,d=vert?3.4:.8,rot=Math.abs(sn)>.7;const c={x:wx,z:wz,hx:(rot?d:w)/2,hz:(rot?w:d)/2,low:true};cov.push(c);cv.push(c)}
 cyl(.05,.05,3.2,0x333333,1.6,1.6,1.6,g,6);bx(.9,.55,.04,0xd8c25a,2.06,2.9,1.6,g);
 medBag(x+.6,z+.6);const m=new THREE.Group();bx(1.05,.5,.6,M_olive,0,.34,0,m);bx(1.1,.12,.65,M_olive,0,.65,0,m);[-.35,.35].forEach(a=>bx(.08,.66,.68,M_black,a,.39,0,m));m.position.set(x-.7,0,z-.3);scene.add(m);crates.push({m});
 return {g,cv,x,z}}
function clearLevel(){opsClear();phClear();vestClear();clearHouse();layoutClear();fireClear();bossClear();meleeClear();sty('mapB','display','none');for(const c of caches){scene.remove(c.g);for(const o of c.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}}caches=[];for(const c of camps){scene.remove(c.g);for(const o of c.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}for(const o of c.hid){o.v.visible=true;if(!cov.includes(o.c))cov.push(o.c)}}
 for(const t of turrets)scene.remove(t.g);for(const m of mines)scene.remove(m.g);camps=[];turrets=[];mines=[]}
/* موقع عدو: مخزن ذخيرة (الهدف) جوا حلقة أكياس رمل، مع علم وحراس */
/* ===== السباحة (المرحلة 16 وبعدها، بالساحل): بتفوت عالبحر وبتسبح ببطء، ما فيك تطخ، والعدو بيصيبك أقل. رصيف عدو بالبحر ورا القلعة ===== */
let PIER=null;
const SWIMOK=()=>mission>=16&&!isTower()&&!isTrain()&&curTh==='coast';
const onPier=p=>!!PIER&&p.x>PIER.x0&&p.x<PIER.x1&&p.z>PIER.z0&&p.z<PIER.z1;
const seaAt=p=>curTh==='coast'&&(p.x>55.5||p.z>55.5)&&!onPier(p);
function buildPier(){const x0=60,x1=72,z0=-38,z1=-24,cx=(x0+x1)/2,cz=(z0+z1)/2;PIER={x0,x1,z0,z1};
 const c=buildCamp(cx,cz+1.5);c.pier=true;const g=c.g;
 bx(x1-x0,.4,z1-z0,M_wood,0,-.06,-1.5,g); /* السطح الخشبي، فوق المي بشوي */
 for(const [a,b] of [[x0+.4,z0+.4],[x1-.4,z0+.4],[x0+.4,z1-.4],[x1-.4,z1-.4],[cx,z0+.4],[cx,z1-.4]])cyl(.25,.25,2.4,0x5a3d22,a-cx,-.8,b-cz-1.5,g,8);
 for(const [a,b,w,d] of [[0,z0-cz-1.5+.1,x1-x0,.15],[0,z1-cz-1.5-.1,x1-x0,.15]])bx(w,.5,d,0x5a3d22,a,.3,b,g);
 /* قارب جنب الرصيف */bx(2.2,.8,5.5,0x3a4a3a,x1-cx+2.2,.1,-1.5,g);bx(1.6,.6,1.6,0x2b2f22,x1-cx+2.2,.75,-.2,g);
 return c}
function swimTick(dt){const u=P.userData,sw=SWIMOK()&&!gliderOn()&&seaAt(P.position)&&(state==='play'||state==='hunt')&&!(CAR&&CAR.on)&&!boatOn();
 if(sw!==!!u.swim){u.swim=sw;if(sw){u.st=0;setScope(false);if(!swimTick.hint){swimTick.hint=1;if(tipOK('swimTick.hint'))toast('🏊 عم تسبح: أبطأ، وما فيك تطخ')}}else if(state==='play')u.gun.visible=true;hud()}
 if(sw){if(state==='play')u.gun.visible=false;u.st=0;if((swimTick.t=(swimTick.t||0)-dt)<=0){swimTick.t=.28;const pp=P.position,mv=Math.hypot(pp.x-(swimTick.x||0),pp.z-(swimTick.z||0))>.05;swimTick.x=pp.x;swimTick.z=pp.z;if(mv){spark(pp.x,.15,pp.z,0xe8f6ff,5,1.6,.45,.7);if(Math.random()<.5)SND.step()}}}}
function buildCamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const cv=[],hid=[];
 /* شيل الشجر والصخور اللي جوا الموقع (وبترجع لما تنتهي المرحلة) */
 for(const o of [...trees.map(t=>({v:t.g,c:t.c,x:t.x,z:t.z})),...rocks.map(r=>({v:r.m,c:r.c,x:r.x,z:r.z}))])if(Math.hypot(o.x-x,o.z-z)<5.6&&o.v.visible){o.v.visible=false;const i=cov.indexOf(o.c);if(i>=0)cov.splice(i,1);hid.push(o)}
 const dep=new THREE.Group();g.add(dep);
 bx(1.1,.7,1.1,M_wood,-.45,.35,-.4,dep);bx(1.1,.7,1.1,M_wood,.55,.35,-.35,dep);bx(1,.7,1,M_wood,.05,1.05,-.38,dep).rotation.y=.3;
 [[-.7,.6],[-.15,.75],[.45,.65]].forEach(([a,b2],i)=>{cyl(.3,.3,.95,i===1?0x8a2a1e:M_olive,a,.48,b2,dep,12);cyl(.31,.31,.05,M_black,a,.96,b2,dep,12)});
 const tarp=bx(2.4,.06,1.6,0x4e5232,.05,1.45,-.35,dep);tarp.rotation.z=.08;
 cyl(.04,.04,3.4,0x333333,1.25,1.7,.9,g);bx(.9,.55,.03,0x9a2318,1.7,3.1,.9,g);
 const away=Math.atan2(-x,-z);
 for(let a=0;a<Math.PI*2;a+=.3){let da=Math.abs(((a-away+Math.PI*3)%(Math.PI*2))-Math.PI);if(da<.45)continue;
  const bxp=Math.sin(a)*4.2,bzp=Math.cos(a)*4.2;for(let r=0;r<2;r++){const m=mesh(bagG,r?0xa8946a:0x998660,bxp,.2+r*.3,bzp,g);m.scale.set(1,.38,.7);m.rotation.y=a+Math.PI/2}
  const o={x:x+bxp,z:z+bzp,r:.62,low:true};cov.push(o);cv.push(o)}
 const dc={x,z:z-.35,hx:1.1,hz:.95,low:false};cov.push(dc);cv.push(dc);
 const hpv=30+10*ML();return{g,dep,x,z,hp:hpv,max:hpv,cv,dc,hid,down:false,bt:0}}
/* رشاش فوق برج السور: بيدور ويطلق عليك إذا شافك */
function buildTurret(i){const [x,z]=TOWERS[i],g=new THREE.Group();g.position.set(x,4.7,z);scene.add(g);
 cyl(.55,.65,.4,M_black,0,.2,0,g,12);const head=new THREE.Group();head.position.y=.6;g.add(head);
 bx(.7,.45,.9,M_olive,0,0,0,head);bx(.9,.6,.08,M_steel,0,.05,.45,head);[-.12,.12].forEach(a=>cyl(.05,.05,1.1,M_black,a,0,.95,head,8).rotation.x=Math.PI/2);
 const tc=cov.find(o=>o.x===x&&o.z===z&&o.hx===1);const hpv=15+3*ML();return{g,head,x,z,y:4.7,hp:hpv,max:hpv,cd:rnd(1,2.5),tc,down:false}}
function buildMine(){let x,z,i=0;do{x=rnd(-28,28);z=rnd(-14,28)}while((!free(x,z,1)||Math.hypot(x,z-22)<9)&&++i<80);
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cyl(.34,.38,.08,0x3a3d2c,0,.04,0,g,14);cyl(.12,.12,.06,M_black,0,.1,0,g,10);
 const l=mesh(geo('ml',()=>new THREE.SphereGeometry(.05,6,4)),M_red,0,.15,0,g);return{g,x,z,l,t:Math.random()*2}}
/* ===== مهمة جانبية: خريطة العدو ببيت. بتفوت، بتفتح الصندوق، بتاخد الخريطة، بتطلع قبل ما ينفجر البيت ===== */
const sideOn=m=>m>=6&&m%3===0&&m<100&&!(m<=LV.length&&(LV[m-1].tower||LV[m-1].train||LV[m-1].naval||LV[m-1].queen));
let HOUSE=null;
const HCOL={forest:[0x7a5434,0x3b2a1c,0x5b3b22],coast:[0xe6e0d2,0x2f5d8a,0xb8743c],mountain:[0x8d887c,0x4a3d33,0x5c5148],city:[0x9c968c,0x5a5048,0x6d6a66],colony:[0xc49a62,0x7a4e2c,0x9a6a3c],moon:[0xb8c0cc,0x30455a,0x6d7a8a]};
const SCROLLT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(12,16,22,.78)';g.beginPath();g.arc(64,64,60,0,6.3);g.fill();g.strokeStyle='#e8b923';g.lineWidth=6;g.stroke();
 g.font='68px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('📜',64,70);return new THREE.CanvasTexture(c)})();
function buildHouse(){const nat=new Set([...trees.map(t=>t.c),...rocks.map(r=>r.c)]);
 const C=[[-52,-6],[52,-4],[-46,40],[44,42],[-30,56],[-58,18],[56,16],[-40,-52],[40,-52]].sort(()=>Math.random()-.5);
 for(let r=34;r<=66;r+=8)for(let a=0;a<24;a++)C.push([Math.round(Math.sin(a/24*6.283)*r),Math.round(Math.cos(a/24*6.283)*r)]); /* إذا المطارح الأساسية مليانة (المدينة) منفتّش بحلقة أوسع */let X,Z;
 for(const c of C){let [x,z]=c;if(curTh==='coast'){x=Math.min(x,44);z=Math.min(z,44)}
  if(camps.some(k=>Math.hypot(k.g.position.x-x,k.g.position.z-z)<14)||turrets.some(t=>Math.hypot(t.g.position.x-x,t.g.position.z-z)<10))continue;
  if(Math.hypot(x,z-22)<16||Math.hypot(x,z+30)<24||Math.abs(x)<20&&z<-12)continue;
  if(cov.some(o=>!nat.has(o)&&(o.r?Math.hypot(x-o.x,z-o.z)<o.r+6:Math.abs(x-o.x)<o.hx+6&&Math.abs(z-o.z)<o.hz+6)))continue;X=x;Z=z;break}
 if(X==null)return;
 /* الباب لجهة نص الخريطة */
 const th=Math.abs(X)>Math.abs(Z)?(X>0?-Math.PI/2:Math.PI/2):(Z>0?Math.PI:0),cs=Math.cos(th),sn=Math.sin(th);
 const W2=3.5,D2=3,HT=3,T=.3,col=HCOL[curTh]||HCOL.city;
 const g=new THREE.Group();g.position.set(X,0,Z);g.rotation.y=th;scene.add(g);
 const wm=new THREE.MeshLambertMaterial({color:col[0],transparent:true,opacity:1}),rm=new THREE.MeshLambertMaterial({color:col[2],transparent:true,opacity:1});
 const walls=new THREE.Group();g.add(walls);const cv=[],hid=[];
 const W=(w,d,x,z,box)=>{bx(w,HT,d,wm,x,HT/2,z,walls);if(box!==false){const wx=X+x*cs+z*sn,wz=Z-x*sn+z*cs,sw=Math.abs(sn)>.5;const o={x:wx,z:wz,hx:(sw?d:w)/2,hz:(sw?w:d)/2};cov.push(o);cv.push(o)}};
 W(W2*2,T,0,-D2);W(T,D2*2,-W2,0);W(T,D2*2,W2,0);W(W2-.9,T,-(W2+.9)/2,D2);W(W2-.9,T,(W2+.9)/2,D2);
 bx(1.8,.55,T,wm,0,HT-.27,D2,walls);/* فوق الباب */
 const win=lam(0x1a1f24);[-W2,W2].forEach(x=>bx(T+.06,.7,1.1,win,x,1.8,0,walls));bx(1.1,.7,T+.06,win,-1.8,1.8,-D2,walls);
 bx(W2*2-.2,.04,D2*2-.2,lam(col[1]),0,.02,0,g).receiveShadow=true;
 const roof=new THREE.Group();g.add(roof);bx(W2*2+.6,.26,D2*2+.6,rm,0,HT+.13,0,roof);bx(W2*2+.6,.4,.18,rm,0,HT+.45,D2+.21,roof);bx(W2*2+.6,.4,.18,rm,0,HT+.45,-D2-.21,roof);
 /* جوّا: طاولة وتخت وصندوق */
 const wood=lam(0x6b4a2e);bx(1.3,.08,.75,wood,2.1,.75,-2.1,g);[[-.55,-.3],[.55,-.3],[-.55,.3],[.55,.3]].forEach(([a,b2])=>bx(.07,.72,.07,wood,2.1+a,.36,-2.1+b2,g));
 bx(.3,.22,.3,lam(0xe8b923),2.3,.9,-2.1,g);bx(.9,.4,1.9,lam(0x4e5232),-2.6,.2,-1.5,g);
 const ch=chestModel(0,0);g.add(ch.g);ch.g.position.set(0,0,-2.2);
 const L2W=(x,z)=>({x:X+x*cs+z*sn,z:Z-x*sn+z*cs});
 for(const [x,z,hx,hz] of [[0,-2.2,.75,.5],[2.1,-2.1,.65,.38],[-2.6,-1.5,.45,.95]]){const p=L2W(x,z),sw=Math.abs(sn)>.5,o={x:p.x,z:p.z,hx:sw?hz:hx,hz:sw?hx:hz,low:true};cov.push(o);cv.push(o)}
 for(const o of [...trees.map(t=>({v:t.g,c:t.c,x:t.x,z:t.z})),...rocks.map(r=>({v:r.m,c:r.c,x:r.x,z:r.z}))])if(Math.hypot(o.x-X,o.z-Z)<7&&o.v.visible){o.v.visible=false;const i=cov.indexOf(o.c);if(i>=0)cov.splice(i,1);hid.push(o)}
 for(const m of mines)if(Math.hypot(m.g.position.x-X,m.g.position.z-Z)<6.5)m.g.position.x+=X>0?-9:9;
 const mk=new THREE.Sprite(new THREE.SpriteMaterial({map:SCROLLT,transparent:true}));mk.scale.set(1.3,1.3,1);mk.position.set(X,HT+2.4,Z);mk.renderOrder=998;scene.add(mk);
 HOUSE={g,walls,roof,wm,rm,cv,hid,ch,mk,X,Z,cs,sn,W2,D2,chest:L2W(0,-1.2),door:L2W(0,D2+1.2),open:0,got:false,fuse:0,done:false,t:0,lastHp:0,beat:0};
 /* حراس: تنين جوّا وواحد عالباب */
 for(const [x,z] of [[-1.6,.6],[1.6,.2],[1.4,D2+1.6]]){spawnEnemy('field');const e=en[en.length-1],p=L2W(x,z);e.g.position.set(p.x,0,p.z)}}
function clearHouse(){const h=HOUSE;if(!h)return;scene.remove(h.g,h.mk);if(h.rub)scene.remove(h.rub);for(const o of h.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}for(const o of h.hid){o.v.visible=true;if(!cov.includes(o.c))cov.push(o.c)}HOUSE=null}
const inHouse=(p,m)=>{const h=HOUSE,dx=p.x-h.X,dz=p.z-h.Z,lx=dx*h.cs-dz*h.sn,lz=dx*h.sn+dz*h.cs;return Math.abs(lx)<h.W2+(m||0)&&Math.abs(lz)<h.D2+(m||0)};
const MINEMK=new THREE.RingGeometry(.75,.95,24),INTEL=geo('intel',()=>new THREE.CylinderGeometry(.2,0,.42,8)),INTELM=new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.92,depthTest:false,depthWrite:false,fog:false});
function houseTick(dt){const h=HOUSE;if(!h){txt('side','');return}h.t+=dt;
 const veh=CAR&&CAR.on||heliOn()||jetOn()||tankOn()||boatOn();
 /* لما تكون جوّا: السقف بيختفي والحيطان بتصير شفافة لتشوف حالك */
 const ins=!h.done&&inHouse(P.position,.6),tg=ins?.28:1;h.wm.opacity+=(tg-h.wm.opacity)*Math.min(1,dt*8);h.wm.depthWrite=h.wm.opacity>.9;h.roof.visible=!ins;
 if(!h.got){h.mk.position.y=3+2.4+Math.sin(h.t*2.4)*.18;h.mk.visible=Math.hypot(P.position.x-h.X,P.position.z-h.Z)>8;
  const near=state==='play'&&!veh&&dd(P.position,h.chest)<1.9;
  if(h.open>0){if(!near||hp<h.lastHp-.01){h.open=0;toast(tl('📜 انقطع فتح الصندوق','📜 Opening interrupted'))}else{h.open+=dt;if(h.open>=2)takeMap()}}
  h.lastHp=hp;sty('mapB','display',near?'block':'none');if(near)txt('mapB',h.open>0?'📜 '+tl('عم تفتح… ','Opening… ')+Math.round(h.open/2*100)+'%':'📜 '+tl('افتح الصندوق','Open the chest'));
  if(near&&K.f&&h.open<=0)startOpen();
  txt('side',state==='play'?'📜 '+tl('جانبية: خود الخريطة من البيت وفجّره','Side: take the map from the house, then blow it up'):'')}
 else sty('mapB','display','none');
 if(h.got&&!h.done){h.ch.lid.rotation.x=Math.max(-1.9,h.ch.lid.rotation.x-dt*4);
  const k=Math.ceil(h.fuse);h.fuse-=dt;if(Math.ceil(h.fuse)!==k&&h.fuse>0)SND.beep(h.fuse<2?1300:900);
  txt('side','💣 '+(inHouse(P.position,1)?tl('اطلع من البيت! ','Get out of the house! '):tl('البيت رح ينفجر: ','House blows in: '))+Math.max(0,Math.ceil(h.fuse)));
  if(h.fuse<=0)houseBoom()}
 if(h.done){if(h.smoke>0){h.smoke-=dt;if(Math.random()<dt*6)puff(h.X+rnd(-3,3),rnd(.5,2.5),h.Z+rnd(-3,3),rnd(1,1.6))}txt('side',state==='play'?'📜 ✅ '+tl('الخريطة معك: الأعداء والألغام مكشوفين 🔻','Map secured: enemies and mines revealed 🔻'):'')}
 /* الخريطة: الأعداء بيبيّنوا من ورا الحيطان، والألغام عليها دواير حمرا */
 if(MS.intel){const k=1+.15*Math.sin(performance.now()/180);for(const e of en)if(e.hp>0){if(!e.tag){e.tag=mesh(INTEL,INTELM,0,2.9,0,e.g);e.tag.castShadow=false;e.tag.renderOrder=998}e.tag.scale.setScalar(1.7*k)}
  if(!MS.mineMk){MS.mineMk=1;for(const m of mines){const r=new THREE.Mesh(MINEMK,INTELM);r.rotation.x=-Math.PI/2;r.position.y=.12;r.renderOrder=998;m.g.add(r)}}}}
function startOpen(){const h=HOUSE;if(!h||h.got||h.open>0)return;h.open=.001;h.lastHp=hp;SND.pick()}
function takeMap(){const h=HOUSE;h.got=true;h.open=0;h.fuse=6;h.mk.visible=false;MS.side=1;MS.intel=true;const g=25+mission*2;gold+=g;SND.gem();hud();
 toast('📜 '+tl('أخدت الخريطة! الأعداء والألغام مكشوفين 🔻 +','Map taken! Enemies and mines revealed 🔻 +')+g+' 🪙 · 💣 '+tl('اطلع بسرعة!','Get out fast!'));save()}
function houseBoom(){const h=HOUSE;h.done=true;h.smoke=6;boomAt(h.X,1.5,h.Z,true);shakeT=.9;
 for(let i=0;i<5;i++)setTimeout(()=>{if(HOUSE===h)blast3d(h.X+rnd(-3,3),rnd(.8,2.4),h.Z+rnd(-2.5,2.5),1.1)},i*130);
 if(inHouse(P.position,1.2)&&!(CAR&&CAR.on||tankOn())){hp-=45*armM();SND.hurt();toast(tl('💥 كنت جوّا البيت!','💥 You were still inside!'))}
 for(const e of en)if(e.hp>0&&Math.hypot(e.g.position.x-h.X,e.g.position.z-h.Z)<6.5){e.hp=0}
 h.g.remove(h.walls,h.roof);for(const o of h.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}h.cv=[];
 const rub=new THREE.Group();rub.position.set(h.X,0,h.Z);const m=lam(HCOL[curTh]?HCOL[curTh][0]:0x9c968c);
 for(let i=0;i<26;i++){const p=bx(rnd(.5,1.4),rnd(.25,.7),rnd(.5,1.4),i%5?m:lam(0x2a2622),rnd(-3.6,3.6),rnd(.1,.45),rnd(-3,3),rub);p.rotation.set(rnd(-.5,.5),rnd(0,3),rnd(-.5,.5))}
 for(const [x,z] of [[-3.5,-3],[3.5,-3],[-3.5,3]]){const p=bx(.35,rnd(.8,1.6),.35,m,x,.5,z,rub);p.rotation.z=rnd(-.3,.3)}
 scene.add(rub);h.rub=rub;h.ch.g.visible=false}
function setupLevel(){clearLevel();fxClear();if(window.ECHOG)ECHOG.gain.value=echoAmt();WX=null;applyTheme(themeOf(mission));WX=pickWX();skyCol(false);const L=lvl();
 if(!isTower()&&!isTrain())for(let i=0;i<2;i++){const c=buildCache();if(c)caches.push(c)}
 const FAR_SPOTS=[[-62,-40],[60,-44],[-64,32],[62,36]];
 const CSP=campSpots(L);for(let i=0;i<L.camps;i++){let [x,z]=(L.far&&!genOn()&&mission<=LV.length?FAR_SPOTS:CSP)[i];if(curTh==='coast'){x=Math.min(x,47);z=Math.min(z,47)}/* عالساحل البحر بعد 55: لا تحط مخزن بالمي */const c=buildCamp(x,z);camps.push(c);
  for(let k=0;k<2;k++){spawnEnemy('field');const e=en[en.length-1];const a=rnd(0,6.3),r=rnd(1.8,3.2);e.g.position.set(x+Math.sin(a)*r,0,z+Math.cos(a)*r)}}
 buildLayout();
 for(let i=0;i<L.tur;i++)turrets.push(buildTurret(i));
 PIER=null;if(L.pier&&mission<=LV.length){const c=buildPier();camps.push(c);for(let k=0;k<2;k++){spawnEnemy('field');const e=en[en.length-1];e.g.position.set(rnd(PIER.x0+2,PIER.x1-2),0,rnd(PIER.z0+2,PIER.z1-4))}}
 for(let i=0;i<L.mines;i++)mines.push(buildMine());
 if(L.boss){spawnEnemy('yard',0);const e=en[en.length-1];e.boss=true;e.hp=50+10*ML();e.g.scale.setScalar(1.35);e.g.position.set(0,0,-24);if(L.queen)makeQueen(e);if(L.cboss)bossMake(e);e.hp0=e.hp}
 if(L.extra)for(let i=0;i<L.extra;i++)spawnEnemy('field');
 if(mission>LV.length){const extra=Math.min(10,mission-LV.length);for(let i=0;i<extra*2;i++)spawnEnemy('field')}
 if(sideOn(mission))buildHouse();opsSetup()}
/* ===== مهمات خاصة بالمراحل 21–100: إنقاذ رهائن، دفاع عن محطة اتصال، تخريب وهروب، مرافقة قافلة ===== */
let OPS=null;const FRIENDS=[],OPSX={x:0,z:34}; /* نقطة الإخلاء = منطقة الإنزال */
const OPSM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.95,depthTest:false,depthWrite:false,fog:false});
function opBeam(col,r){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const b=new THREE.Mesh(geo('opbeam',()=>new THREE.CylinderGeometry(.55,.55,60,12,1,true)),m);b.position.y=30;g.add(b);
 if(r){const ring=new THREE.Mesh(new THREE.RingGeometry(r-.45,r,40),m);ring.rotation.x=-Math.PI/2;ring.position.y=.15;g.add(ring)}scene.add(g);OPS.mk.push(g);return g}
function opMark(col,par,y){const m=new THREE.Mesh(INTEL,OPSM(col));m.position.y=y;m.scale.setScalar(2.2);m.renderOrder=998;par.add(m);return m}
function opCov(o){cov.push(o);OPS.cov.push(o);return o}
const opLim=()=>curTh==='coast'?44:66;
function opNear(x,z,r){const L=opLim();x=clamp(x,-66,L);z=clamp(z,-66,L);for(let i=0;i<80;i++){const a=x+(i?rnd(-1,1)*i*.4:0),b=z+(i?rnd(-1,1)*i*.4:0);if(Math.abs(a)<=66&&Math.abs(b)<=66&&a<=L&&b<=L&&free(a,b,r))return[a,b]}return[x,z]}
function opSpots(C,r,n,gap){const out=[],L=opLim();C=C.slice().sort(()=>Math.random()-.5);
 const try1=(x,z)=>{for(let i=0;i<40;i++){const a=clamp(x+(i?rnd(-7,7):0),-66,L),b=clamp(z+(i?rnd(-7,7):0),-66,L);if(free(a,b,r)&&Math.hypot(a-OPSX.x,b-OPSX.z)>24&&out.every(q=>Math.hypot(q[0]-a,q[1]-b)>gap)){out.push([a,b]);return}}};
 for(const [x,z] of C){if(out.length>=n)break;try1(x,z)}
 for(let k=0;k<60&&out.length<n;k++){const a=rnd(0,6.3),rr=rnd(30,60);try1(Math.sin(a)*rr,Math.cos(a)*rr)}return out}
function opFoe(x,z,kind){spawnEnemy(kind||'field');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;e.op=1;return e}
function opGuard(x,z,n){for(let k=0;k<n;k++){spawnEnemy('field');const e=en[en.length-1];let a=x,b=z;for(let i=0;i<30;i++){const t=rnd(0,6.3),rr=rnd(3,6);a=x+Math.sin(t)*rr;b=z+Math.cos(t)*rr;if(free(a,b,.8))break}e.g.position.set(a,0,b)}}
function opEdge(cx,cz,r0,r1){const L=opLim();for(let i=0;i<50;i++){const a=rnd(0,6.3),r=rnd(r0,r1),x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(Math.abs(x)<=68&&Math.abs(z)<=68&&x<=L+2&&z<=L+2&&free(x,z,.8))return[x,z]}return null}
/* اللاعب راكب شي؟ (الرهائن بيطلعوا معه إذا المركبة قريبة وعالأرض) */
function opVeh(){if(CAR&&CAR.on)return{p:CAR.m.position,low:true};if(heliOn())return{p:HELI.m.position,low:(HELI.alt||0)<2.5};if(tankOn())return{p:TANK.m.position,low:true};if(horseOn())return{p:HRS.m.position,low:true};if(jetOn())return{p:JET.m.position,low:false};return null}
function opsSetup(){opsClear();const L=lvl(),k=L.op;if(!k||isTower()||isTrain()||mission>LV.length)return;
 OPS={k,d:clamp((mission-21)/79,0,1),cov:[],mk:[],g:new THREE.Group(),done:false,fail:false};scene.add(OPS.g);
 ({rescue:opRescue,defend:opDefend,sabotage:opSab,convoy:opConvoy,stealth:opStl,hvt:opHvt})[k]()}
function opsClear(){if(OPS){scene.remove(OPS.g);for(const m of OPS.mk)scene.remove(m);for(const o of OPS.cov){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}
 for(const g of FRIENDS)scene.remove(g);if(OPS.tk)scene.remove(OPS.tk.m)}OPS=null;FRIENDS.length=0;txt('ops','')}
const opsReady=()=>!OPS||OPS.done||OPS.fail;
function opEnd(ok,msg){if(ok)OPS.done=true;else OPS.fail=true;for(const m of OPS.mk)m.visible=false;toast(msg,4200);if(ok){SND.gem();setTimeout(()=>hqSay('e_win',false),600)}else play('lose',.5)}
function opsTick(dt){if(!OPS||state!=='play')return;
 if(!OPS.done&&!OPS.fail){const f={rescue:opRescueTick,defend:opDefTick,sabotage:opSabTick,convoy:opConvTick,stealth:opStlTick,hvt:opHvtTick}[OPS.k];f(dt)}
 else if(OPS.k==='convoy'||OPS.k==='rescue'||OPS.k==='hvt'){const f={rescue:opRescueTick,convoy:opConvTick,hvt:opHvtTick}[OPS.k];f(dt)}
 if(baseDown&&!en.length&&!leftCamps()&&!opsReady())txt('on','🎯 '+tl('باقي: ','Still to do: ')+goal(mission).t)}
/* رصاص العدو بيصيب الرهائن والشاحنة */
function opBul(p){if(!OPS||OPS.done||OPS.fail)return false;
 if(OPS.hs&&p.y<2.2)for(const h of OPS.hs)if((h.st==='follow'||h.st==='tied')&&dd(p,h.g.position)<.45&&Math.random()<.6){h.hp-=1;spark(p.x,1.2,p.z,0x8a1c14,5,2,.35);return true}
 const t=OPS.tk;if(t&&p.y<3.2&&dd(p,t.m.position)<2.3){t.hp-=.6;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25);return true}return false}

/* ---- 🧑‍🤝‍🧑 إنقاذ الرهائن: بتفك قيدهن، بيلحقوك (أو بيركبوا معك)، وبتوصّلهن لنقطة الإنزال ---- */
function opRescue(){OPS.hs=[];OPS.trail=[];OPS.saved=0;OPS.lost=0;const sp=[];
 for(const c of camps.slice(0,3))for(let i=0;i<30;i++){const a=rnd(0,6.3),x=c.x+Math.sin(a)*2.9,z=c.z+Math.cos(a)*2.9;if(free(x,z,.6)){sp.push([x,z]);break}}
 if(sp.length<3)for(const q of opSpots([[-50,-6],[50,-8],[-46,40],[46,40],[-56,14],[56,14],[-36,-50],[36,-50]],1.5,3-sp.length,16)){sp.push(q);opGuard(q[0],q[1],2)}
 for(const [x,z] of sp.slice(0,3)){const g=man(true,0);g.userData.kind='hostage';g.userData.tint=0xe88a3a;g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);g.userData.gun.visible=false;for(const q of g.userData.guns||[])q.visible=false;scene.add(g);FRIENDS.push(g);
  const h={g,st:'tied',hp:12,un:0,mk:opMark(0xffc21a,OPS.g,2.7)};g.userData.oh=h;OPS.hs.push(h)}
 OPS.ex=opBeam(0x39e07a,5.5);OPS.ex.position.set(OPSX.x,0,OPSX.z)}
function opRescueTick(dt){const hs=OPS.hs,pp=P.position,veh=opVeh(),tr=OPS.trail,l=tr[0],live=!OPS.done&&!OPS.fail;let msg='',k=0;
 if(!l||Math.hypot(l.x-pp.x,l.z-pp.z)>.7){tr.unshift({x:pp.x,z:pp.z});if(tr.length>40)tr.pop()}
 for(const h of hs){const g=h.g,p=g.position;
  h.mk.position.set(p.x,(h.st==='tied'?2.7+Math.sin(performance.now()/250)*.15:2.5),p.z);if(h.st==='ride')h.mk.visible=false;else if(h.st==='follow')h.mk.visible=true;
  if(h.st==='safe')continue;if(h.st==='dead'){anim(g,dt,false);continue}
  if(h.hp<=0){h.st='dead';g.visible=true;g.userData.dying=true;pickDeath(g);h.mk.visible=false;OPS.lost++;SND.hurt();toast(tl('💀 انقتل رهينة!','💀 A hostage was killed!'));continue}
  if(h.st==='tied'){h.mk.rotation.y+=dt*3;const d=Math.hypot(pp.x-p.x,pp.z-p.z);
   if(d<2.5&&!veh){h.un+=dt;msg='🔓 '+tl('عم تفك القيد… ','Untying… ')+Math.round(Math.min(1,h.un/1.2)*100)+'%';
    if(h.un>=1.2){h.st='follow';h.mk.material=OPSM(0x39e07a);h.mk.scale.setScalar(1.3);SND.pick();toast(tl('🔓 حرّرت رهينة! هلّق بيلحقك. رجّعه لنقطة الإنزال 🟢','🔓 Hostage freed! They follow you now. Bring them to the drop zone 🟢'),3500)}}
   else h.un=Math.max(0,h.un-dt);anim(g,dt,true);continue}
  if(veh&&veh.low&&h.st==='follow'&&Math.hypot(veh.p.x-p.x,veh.p.z-p.z)<7){h.st='ride';g.visible=false}
  if(h.st==='ride'){if(veh){p.set(veh.p.x,0,veh.p.z)}else{h.st='follow';g.visible=true;p.set(pp.x+rnd(-1.5,1.5),0,pp.z+rnd(-1.5,1.5));push(p,.4)}}
  if(h.st==='follow'){const tg=tr[Math.min(tr.length-1,3+k*3)]||pp,dx=tg.x-p.x,dz=tg.z-p.z,d=Math.hypot(dx,dz),far=Math.hypot(pp.x-p.x,pp.z-p.z);k++;
   if(far<45&&d>.6){const v=Math.min(6.6,d*2.4);p.x+=dx/d*v*dt;p.z+=dz/d*v*dt;push(p,.4);turn(g,Math.atan2(dx,dz),10,dt)}anim(g,dt,far>=45)}
  const q=h.st==='ride'?veh.p:p;
  if(live&&(h.st!=='ride'||veh.low)&&Math.hypot(q.x-OPSX.x,q.z-OPSX.z)<6.5){h.st='safe';g.visible=false;h.mk.visible=false;OPS.saved++;MS.resc=OPS.saved;SND.pick();toast(tl('🟢 رهينة بأمان! ','🟢 Hostage safe! ')+OPS.saved+'/3')}}
 if(!live)return;
 if(!hs.some(h=>h.st!=='safe'&&h.st!=='dead')){if(OPS.saved>=hs.length)opEnd(true,tl('🧑‍🤝‍🧑 كل الرهائن بأمان! المهمة نجحت ✅','🧑‍🤝‍🧑 All hostages are safe! Mission complete ✅'));else opEnd(false,tl('💀 ما قدرت تنقذ كل الرهائن. المهمة فشلت','💀 Not every hostage made it. Mission failed'))}
 const go=hs.some(h=>h.st==='follow'||h.st==='ride');
 txt('ops',OPS.done?'🧑‍🤝‍🧑 ✅':OPS.fail?'🧑‍🤝‍🧑 ✗':msg||('🧑‍🤝‍🧑 '+tl('رهائن بأمان ','Hostages safe ')+OPS.saved+'/3'+(OPS.lost?' · 💀'+OPS.lost:'')+(go?' · 🟢 '+tl('نقطة الإنزال ','drop zone ')+Math.round(Math.hypot(pp.x-OPSX.x,pp.z-OPSX.z))+tl('م','m'):' · 🟡 '+tl('حرّرهن','free them'))))}

/* ---- 📡 الدفاع عن محطة الاتصال: لما توصل بيبلّش الهجوم، وبتصمد لحد ما يخلص الوقت ---- */
function opDefend(){const [x,z]=opSpots([[-44,4],[44,4],[-40,36],[40,36],[-50,-22],[50,-22]],6,1,0)[0]||opNear(-40,30,5),g=new THREE.Group();g.position.set(x,0,z);OPS.g.add(g);
 bx(4.6,.22,4.6,M_conc,0,.11,0,g);bx(2.6,2.2,2.2,M_olive,0,1.32,0,g);bx(3,.2,2.6,0x3b4226,0,2.52,0,g);bx(1,.5,.06,0x15242e,0,1.6,1.11,g);bx(.7,1.5,.06,0x23261c,-.7,.97,1.11,g);
 cyl(.07,.11,9,M_steel,1.4,4.6,-.7,g,6);for(let i=0;i<4;i++)cyl(.02,.02,6,M_black,1.4+(i%2?.9:-.9)*.6,3.2,-.7+(i>1?.9:-.9)*.6,g,4).rotation.set(i>1?.15:-.15,0,i%2?-.15:.15);
 const dish=cyl(.85,.15,.28,0xd6d9dc,-.6,3.2,-.4,g,16);dish.rotation.x=-1;dish.rotation.z=.5;
 OPS.lt=sph(.16,new THREE.MeshBasicMaterial({color:0xff3030}),1.4,9.2,-.7,g);
 opCov({x,z,hx:1.4,hz:1.2});
 for(let i=0;i<8;i++){if(i===0)continue;const a=i/8*6.283,r=5.4,sx=Math.sin(a)*r,sz=Math.cos(a)*r,s=new THREE.Group();s.position.set(sx,0,sz);s.rotation.y=a+Math.PI/2;g.add(s);
  for(let row=0;row<3;row++)for(let j=0;j<4-(row%2);j++){const m=mesh(bagG,row%2?0xa8946a:0x998660,(j-(3-(row%2))/2)*.85,.2+row*.3,0,s);m.scale.set(1,.38,.7)}
  for(const o of [-.85,.85])opCov({x:x+sx+Math.cos(a)*o,z:z+sz-Math.sin(a)*o,r:.75,low:true})}
 OPS.st={x,z,g,hp:100,on:false,T:Math.round(60+40*OPS.d),sp:1.5,cap:Math.round(5+3*OPS.d),wt:0};opBeam(0x39e07a,6.5).position.set(x,0,z)}
function opDefTick(dt){const s=OPS.st,pp=P.position,d=Math.hypot(pp.x-s.x,pp.z-s.z);OPS.lt.visible=((performance.now()/300)|0)%2===0;
 if(!s.on){txt('ops','📡 '+tl('روح عالمحطة ودافع عنها ','Reach the radio station and defend it ')+s.T+tl('ث','s')+' · '+Math.round(d)+tl('م','m'));
  if(d<8){s.on=true;s.left=s.T;toast(tl('📡 العدو جاي عالمحطة! اصمد ','📡 Enemies are coming for the station! Hold for ')+s.T+tl(' ثانية',' s'),3800);play('alert',.8)}return}
 s.left-=dt;s.sp-=dt;s.wt-=dt;const wave=en.filter(e=>e.op&&e.hp>0);
 if(s.sp<=0&&wave.length<s.cap){s.sp=Math.max(3.2,6.5-3*OPS.d);const n=OPS.d>.5?3:2;for(let i=0;i<n;i++){const q=opEdge(s.x,s.z,36,54);if(q)opFoe(q[0],q[1],Math.random()<.45?'rush':'field')}}
 let n=0;for(const e of wave)if(Math.hypot(e.g.position.x-s.x,e.g.position.z-s.z)<7.5)n++;const away=d>20;s.hp-=(n*2.2+(away?3:0))*dt;
 if((n||away)&&s.wt<=0){s.wt=5;toast(away?tl('⚠️ ارجع عالمحطة! عم تنضرب','⚠️ Get back to the station! It is taking damage'):tl('⚠️ العدو وصل عالمحطة!','⚠️ Enemies reached the station!'),2200)}
 if(s.hp<=0){boomAt(s.x,1.5,s.z,true);s.g.scale.y=.4;s.g.traverse(o=>{if(o.isMesh)o.material=lam(0x262626)});opEnd(false,tl('💥 العدو دمّر المحطة. المهمة فشلت','💥 The enemy destroyed the station. Mission failed'));txt('ops','📡 ✗');return}
 if(s.left<=0){MS.defd=1;opEnd(true,tl('📡 صمدت! المحطة بأمان. المهمة نجحت ✅','📡 You held out! The station is safe. Mission complete ✅'));txt('ops','📡 ✅');return}
 txt('ops','📡 '+tl('اصمد ','Hold ')+Math.ceil(s.left)+tl('ث','s')+' · '+tl('المحطة ','station ')+'❤️'+Math.ceil(s.hp)+'%'+(away?' · ⚠️ '+tl('ارجع!','go back!'):''))}

/* ---- 💣 تخريب وهروب: بتزرع متفجرة بكل هدف، وبعد آخر وحدة عندك ثواني لتبعد ---- */
function opModel(k,g){if(k==='radar'){bx(2,1.2,2,M_olive,0,.6,0,g);cyl(.14,.14,1.8,M_steel,0,2.1,0,g,8);const d=cyl(1.4,.25,.35,0xcfd2d4,0,3.2,0,g,18);d.rotation.x=-.9;cyl(.03,.03,1.1,M_black,0,3.5,.45,g,4).rotation.x=-.9}
 else if(k==='fuel'){for(const x of [-.9,.9]){cyl(.8,.8,3.4,0xa7ae9c,x,.95,0,g,16).rotation.x=Math.PI/2;cyl(.81,.81,.25,0xb8352a,x,.95,0,g,16).rotation.x=Math.PI/2;bx(.2,.5,2.6,M_black,x,.25,0,g)}cyl(.08,.08,2,M_steel,0,1.6,0,g,6).rotation.z=Math.PI/2}
 else{bx(3,.35,1.6,M_olive,0,.45,0,g);for(const z of [-.4,.4]){cyl(.17,.17,2.6,0xd9dadb,0,.85,z,g,10).rotation.z=Math.PI/2;cyl(0,.17,.5,0xb8352a,1.55,.85,z,g,10).rotation.z=-Math.PI/2}bx(1,1,1,M_wood,-.9,.5,1.4,g);bx(1,1,1,M_wood,.4,.5,1.5,g)}}
function opSab(){OPS.tg=[];OPS.cd=-1;opSpots([[-52,-8],[52,-6],[-44,-48],[44,-48],[-58,24],[58,22],[-26,-58],[26,-58],[-30,44],[30,44]],3.4,3,22).forEach(([x,z],i)=>{
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);OPS.g.add(g);opModel(['radar','fuel','missile'][i%3],g);opCov({x,z,r:1.9});
  const mk=opBeam(0xff9a2a,3.4);mk.position.set(x,0,z);opGuard(x,z,2);OPS.tg.push({x,z,g,mk,pl:0,set:false})})}
function opSabTick(dt){const pp=P.position,veh=opVeh(),T=OPS.tg;let msg='';
 if(OPS.cd<0){for(const t of T){if(t.set)continue;if(Math.hypot(pp.x-t.x,pp.z-t.z)<3.4&&!veh){t.pl+=dt;msg='💣 '+tl('عم تزرع المتفجرة… ','Planting the charge… ')+Math.round(Math.min(1,t.pl/1.6)*100)+'%';
    if(t.pl>=1.6){t.set=true;SND.pick();tone(1200,1200,.06,.12,'square');const c=new THREE.Group();c.position.set(0,1.3,0);t.g.add(c);bx(.55,.32,.22,0x2b2b2b,0,0,0,c);bx(.56,.06,.23,0xc9a24a,0,.1,0,c);t.led=sph(.06,new THREE.MeshBasicMaterial({color:0xff2020}),.2,.18,.1,c);
     t.mk.children[0].material.color.setHex(0xff3030);const n=T.filter(q=>q.set).length;if(n<T.length)toast('💣 '+tl('متفجرة ','Charge ')+n+'/'+T.length+tl(' جاهزة',' set'))}}else t.pl=Math.max(0,t.pl-dt*.5)}
  const n=T.filter(t=>t.set).length;
  if(n>=T.length){OPS.cd=Math.round(35-8*OPS.d);play('alert',.9);toast(tl('🏃 كل المتفجرات جاهزة! اهرب وابعد 30م عن كل الأهداف','🏃 All charges set! Run, get 30 m from every target'),4200)}
  else{const nx=Math.min(...T.filter(t=>!t.set).map(t=>Math.hypot(pp.x-t.x,pp.z-t.z)));txt('ops',msg||('💣 '+tl('متفجرات ','Charges ')+n+'/'+T.length+' · '+tl('أقرب هدف ','nearest target ')+Math.round(nx)+tl('م','m')))}return}
 if(OPS.cd>0){const c0=Math.ceil(OPS.cd);OPS.cd-=dt;if(Math.ceil(OPS.cd)!==c0)tone(OPS.cd<10?1100:800,OPS.cd<10?1100:800,.07,OPS.cd<10?.14:.07,'square');
  for(const t of T)if(t.led)t.led.visible=((performance.now()/(OPS.cd<10?110:320))|0)%2===0;
  const near=Math.min(...T.map(t=>Math.hypot(pp.x-t.x,pp.z-t.z)));
  txt('ops','🏃 '+tl('اهرب! ','Run! ')+Math.ceil(Math.max(0,OPS.cd))+tl('ث','s')+' · '+(near<30?'⚠️ '+tl('بعدك ','only ')+Math.round(near)+tl('م (لازم 30)','m away (need 30)'):'✅ '+tl('بعيد كفاية','far enough')));
  if(OPS.cd<=0){OPS.cd=0;OPS.bt=0;OPS.bi=0}return}
 OPS.bt-=dt;if(OPS.bt<=0&&OPS.bi<T.length){const t=T[OPS.bi++];OPS.bt=.5;boomAt(t.x,1.5,t.z,true);blast3d(t.x+rnd(-1,1),2.5,t.z+rnd(-1,1),1.6);if(t.led)t.led.visible=false;t.mk.visible=false;
  t.g.scale.y=.35;t.g.traverse(o=>{if(o.isMesh)o.material=lam(0x222222)});const d=Math.hypot(pp.x-t.x,pp.z-t.z);if(d<30){hp-=MAXHP()*1.3*(1-d/30)*armM();SND.hurt();shakeT=.9}else shakeT=Math.max(shakeT,.35);
  for(const e of en)if(e.hp>0&&Math.hypot(e.g.position.x-t.x,e.g.position.z-t.z)<10)e.hp=0}
 if(OPS.bi>=T.length&&OPS.bt<=0&&hp>0){MS.sabo=T.length;opEnd(true,tl('💥 الأهداف التلاتة طاروا! المهمة نجحت ✅','💥 All three targets destroyed! Mission complete ✅'));txt('ops','💣 ✅')}}

/* ---- 🚚 مرافقة قافلة: الشاحنة بتمشي بس إذا كنت قريب منها، وعالطريق كمائن ---- */
function opPath(S,E){const C=2.5,o=-68,N=Math.round(136/C)+1,L=opLim(),id=(i,j)=>i*N+j,cx=i=>o+i*C,ok=new Uint8Array(N*N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=cx(i),z=cx(j);ok[id(i,j)]=x<=L+1&&z<=L+1&&free(x,z,2.2)?1:0}
 const gi=v=>clamp(Math.round((v-o)/C),0,N-1),si=gi(S[0]),sj=gi(S[1]),ei=gi(E[0]),ej=gi(E[1]);ok[id(si,sj)]=ok[id(ei,ej)]=1;
 const g=new Float32Array(N*N).fill(1e9),from=new Int32Array(N*N).fill(-1),done=new Uint8Array(N*N),open=[id(si,sj)];g[open[0]]=0;
 while(open.length){let bi=0,bf=1e9;for(let k=0;k<open.length;k++){const n=open[k],f=g[n]+Math.hypot((n/N|0)-ei,n%N-ej);if(f<bf){bf=f;bi=k}}
  const n=open[bi];open[bi]=open[open.length-1];open.pop();if(done[n])continue;done[n]=1;const i=n/N|0,j=n%N;if(i===ei&&j===ej)break;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=N||jj>=N)continue;const m=id(ii,jj);if(!ok[m]||done[m])continue;
   if(a&&b&&(!ok[id(i+a,j)]||!ok[id(i,j+b)]))continue;const ng=g[n]+(a&&b?1.414:1);if(ng<g[m]){g[m]=ng;from[m]=n;open.push(m)}}}
 let n=id(ei,ej);if(from[n]<0)return null;const pts=[];while(n>=0){pts.unshift([cx(n/N|0),cx(n%N)]);n=from[n]}pts[0]=S;pts[pts.length-1]=E;
 const los=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.ceil(l);for(let s=1;s<k;s++)if(!free(a[0]+(b[0]-a[0])*s/k,a[1]+(b[1]-a[1])*s/k,2))return false;return true};
 const out=[pts[0]];let i=0;while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!los(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out}
function opConvoy(){const s=Math.random()<.5?1:-1,S=opNear(-62*s,46,2.8),E=opNear(60*s,-36,2.8),path=opPath(S,E)||[S,E];
 loadTruck();const m=TRUCK?TRUCK.clone():jeepModel(),h=Math.atan2(path[1][0]-S[0],path[1][1]-S[1]);m.position.set(S[0],0,S[1]);m.rotation.y=h;scene.add(m);
 OPS.tk={m,hp:100,path,wi:1,v:0,h,truck:!!TRUCK,cv:opCov({x:S[0],z:S[1],r:1.8}),wt:0};OPS.tm=opMark(0x39e07a,OPS.g,0);
 opBeam(0x39e07a,5).position.set(E[0],0,E[1]);
 let tot=0;for(let i=1;i<path.length;i++)tot+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
 OPS.amb=[.3,.55,.8].map(f=>{let need=f*tot;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(need<=l){const t=need/l;return{x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,on:false}}need-=l}return{x:E[0],z:E[1],on:false}})}
function opConvTick(dt){const t=OPS.tk,pp=P.position;
 if(!t.truck&&TRUCK){const n=TRUCK.clone();n.position.copy(t.m.position);n.rotation.y=t.m.rotation.y;scene.remove(t.m);scene.add(n);t.m=n;t.truck=true}
 const p=t.m.position;OPS.tm.position.set(p.x,5.4+Math.sin(performance.now()/250)*.2,p.z);if(OPS.done||OPS.fail){OPS.tm.visible=false;return}
 const d=Math.hypot(pp.x-p.x,pp.z-p.z),wp=t.path[t.wi];t.wt-=dt;
 for(const a of OPS.amb)if(!a.on&&Math.hypot(p.x-a.x,p.z-a.z)<34){a.on=true;const n=2+Math.round(2*OPS.d);for(let i=0;i<n;i++){const q=opEdge(a.x,a.z,12,20);if(q)opFoe(q[0],q[1],i%3===2?'rush':'field')}play('alert',.8);toast(tl('⚠️ كمين! احمِ الشاحنة','⚠️ Ambush! Protect the truck'),2600)}
 const go=d<24;t.v+=((go?5.2:0)-t.v)*Math.min(1,dt*(go?1.2:3));
 if(wp){const dx=wp[0]-p.x,dz=wp[1]-p.z,l=Math.hypot(dx,dz);if(l<1.6)t.wi++;else{const a=Math.atan2(dx,dz),da=Math.atan2(Math.sin(a-t.h),Math.cos(a-t.h));t.h+=da*Math.min(1,dt*2.5);const st=t.v*dt*Math.max(.2,Math.cos(da));p.x+=Math.sin(t.h)*st;p.z+=Math.cos(t.h)*st}}
 t.m.rotation.y=t.h;t.cv.x=p.x;t.cv.z=p.z;
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(q.x-p.x,q.z-p.z)<1.9){boomAt(q.x,.3,q.z,false);scene.remove(q.g);mines.splice(i,1);t.hp-=30;toast(tl('💥 الشاحنة داست عَلغم!','💥 The truck hit a mine!'),2200)}}
 let n=0;for(const e of en)if(e.hp>0&&e.spot&&!e.wc&&Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<16)n++;t.hp-=n*1.1*dt;
 if(n&&t.wt<=0){t.wt=6;toast(tl('⚠️ الشاحنة عم تنضرب!','⚠️ The truck is under fire!'),2000)}
 if(t.hp<=0){boomAt(p.x,1.5,p.z,true);t.m.traverse(o=>{if(o.isMesh)o.material=lam(0x1d1d1d)});opEnd(false,tl('💥 الشاحنة انفجرت. المهمة فشلت','💥 The truck was destroyed. Mission failed'));txt('ops','🚚 ✗');return}
 if(!t.path[t.wi]){MS.conv=1;opEnd(true,tl('🚚 الشاحنة وصلت بأمان! المهمة نجحت ✅','🚚 The truck made it safely! Mission complete ✅'));txt('ops','🚚 ✅');return}
 let rem=Math.hypot(wp[0]-p.x,wp[1]-p.z);for(let i=t.wi+1;i<t.path.length;i++)rem+=Math.hypot(t.path[i][0]-t.path[i-1][0],t.path[i][1]-t.path[i-1][1]);
 txt('ops','🚚 '+tl('الشاحنة ','Truck ')+'❤️'+Math.ceil(t.hp)+'% · '+Math.round(rem)+tl('م للوصول','m to go')+(go?'':' · ⏸️ '+tl('ناطرتك، قرّب منها','waiting, get closer')))}
/* ---- 🥷 تسلّل: 3 ملفات سرّية بأطراف الخريطة، كل واحد عليه حراس. إذا حدا من حراسه شافك (أو سمع طخ قريب) بيحرقوا الملف. بدك ملفين عالأقل ----
   الطرق: اقترب من ورا وسقّطهن بصمت 🔪، أو قنّاصة من بعيد، أو بالطيارة الشراعية، أو ما تقرّب من الحراس أبداً */
function opStl(){OPS.fs=[];opSpots([[-52,-8],[52,-6],[-44,-48],[44,-48],[-58,24],[58,22],[-26,-58],[26,-58],[-30,44],[30,44]],2.6,3,24).forEach(([x,z])=>{
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);OPS.g.add(g);
  bx(1.5,.08,.85,M_wood,0,.82,0,g);for(const a of [-.65,.65])for(const b of [-.33,.33])bx(.08,.82,.08,M_wood,a,.41,b,g);
  const f=new THREE.Group();f.position.set(0,.88,0);g.add(f);bx(.42,.05,.32,0xc9a24a,0,0,0,f);bx(.2,.02,.12,0xb8352a,.05,.035,0,f);bx(.36,.6,.36,0x3c4048,-.45,.3,0,g).position.y=1.16;
  opCov({x,z,r:.9,low:true});const mk=opBeam(0x9a6bff,2.6);mk.position.set(x,0,z);
  const n0=en.length;opGuard(x,z,2+Math.round(OPS.d));const gs=en.slice(n0);for(const e of gs){e.spot=0;e.op=1}
  OPS.fs.push({x,z,g,f,mk,gs,t:0,st:'open'})});
 toast(tl('🥷 مهمة تسلّل: خود الملفات السرّية بلا ما يشوفك حراسها. سقّطهن من ورا بصمت أو من بعيد بالقنّاصة','🥷 Stealth op: grab the secret files without their guards seeing you. Take them down quietly from behind or snipe from afar'),5500)}
function opStlTick(dt){const pp=P.position,veh=opVeh();let msg='';
 for(const f of OPS.fs){if(f.st!=='open')continue;
  if(f.gs.some(e=>e.hp>0&&e.spot)){f.st='burn';f.f.visible=false;f.mk.visible=false;for(let i=0;i<3;i++)setTimeout(()=>spark(f.x,1.1,f.z,0xff7a1a,10,2.2,.6),i*250);play('alert',.7);
   toast(tl('🔥 الحراس كشفوك وحرقوا الملف!','🔥 The guards spotted you and burned the file!'),3200);continue}
  if(Math.hypot(pp.x-f.x,pp.z-f.z)<2.4&&!veh){f.t+=dt;msg='🥷 '+tl('عم تاخد الملف… ','Taking the file… ')+Math.round(Math.min(1,f.t/1.4)*100)+'%';
   if(f.t>=1.4){f.st='got';f.f.visible=false;f.mk.visible=false;SND.pick();MS.stl=OPS.fs.filter(q=>q.st==='got').length;toast('🥷 '+tl('أخدت ملف ','File taken ')+MS.stl+'/'+OPS.fs.length,2200)}}
  else f.t=Math.max(0,f.t-dt*.5)}
 const got=OPS.fs.filter(f=>f.st==='got').length,open=OPS.fs.filter(f=>f.st==='open'),lost=OPS.fs.length-got-open.length;
 if(got>=2||got+open.length<2){const ok=got>=2;opEnd(ok,ok?tl('🥷 سرقت الملفات بلا ما يحسّوا! المهمة نجحت ✅','🥷 You stole the files unseen! Mission complete ✅'):tl('🔥 انحرقوا كتير ملفات. المهمة فشلت','🔥 Too many files were burned. Mission failed'));txt('ops',ok?'🥷 ✅':'🥷 ✗');return}
 const nx=Math.min(...open.map(f=>Math.hypot(pp.x-f.x,pp.z-f.z)));
 txt('ops',msg||('🥷 '+tl('ملفات ','Files ')+got+'/'+OPS.fs.length+(lost?' · 🔥'+lost:'')+' · '+tl('أقرب ملف ','nearest ')+Math.round(nx)+tl('م','m')+' · 👁️ '+tl('ما يشوفك حراسه','stay unseen')))}

/* ---- 🎖️ قائد هربان: قائد العدو مع حراسه. أول ما يحسّ فيك بيركض لسيارة الهروب، وإذا وصلها بيهرب. اقتله قبل ----*/
function opHvt(){const [x,z]=opSpots([[-50,-30],[50,-30],[-54,6],[54,6],[-40,-52],[40,-52]],1.5,1,0)[0]||opNear(-48,-20,1.5);
 let ux=x-OPSX.x,uz=z-OPSX.z;const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;
 /* سيارة الهروب: 32م عالأقل منو، بعيدة عن نقطة الإنزال، وفي طريق إلها (عالأطراف في شجر وصخر بيسدّ الطريق) */
 let E=null,path=null;for(let i=0;i<18&&!E;i++){const a=Math.atan2(ux,uz)+(i%2?1:-1)*Math.ceil(i/2)*.35,r=i<10?44:38,q=opNear(clamp(x+Math.sin(a)*r,-56,56),clamp(z+Math.cos(a)*r,-56,opLim()-6),3);
  const dq=Math.hypot(q[0]-x,q[1]-z);if(dq>32&&dq<52&&Math.hypot(q[0]-OPSX.x,q[1]-OPSX.z)>30){const pa=opPath([x,z],q);if(pa){let L=0;for(let k=1;k<pa.length;k++)L+=Math.hypot(pa[k][0]-pa[k-1][0],pa[k][1]-pa[k-1][1]);if(L<70){E=q;path=pa}}}}
 E=E||opNear(-x*.2,-52,3);
 spawnEnemy('field');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=0;e.op=1;e.hp*=3;e.hm=e.hp;e.hvt=1;
 const cap=new THREE.Group();bx(.36,.1,.36,0x7a1f1f,0,0,0,cap);bx(.1,.06,.04,0xffc21a,0,.04,.18,cap);cap.position.y=1.86;e.g.add(cap);
 const n0=en.length;opGuard(x,z,3);for(const q of en.slice(n0)){q.spot=0;q.op=1}
 const car=jeepModel();car.position.set(E[0],0,E[1]);car.rotation.y=Math.atan2(x-E[0],z-E[1]);OPS.g.add(car);
 OPS.hv={e,E,car,run:false,path0:path,path:null,wi:1,mk:opMark(0xff3030,OPS.g,0),t:0};const b=opBeam(0xff3030,4);b.position.set(E[0],0,E[1]);OPS.hv.b=b}
function opHvtRun(e,dt){const h=OPS.hv,p=e.g.position,w=h.path[h.wi];if(!w){opHvtGone();return}
 const dx=w[0]-p.x,dz=w[1]-p.z,l=Math.hypot(dx,dz);if(l<1.4){h.wi++;return}
 /* إذا علق بشي (أكياس رمل، برج…) بيلفّ عالجنب شوي */
 h.sk=(h.sk||0)+dt;if(h.sk>.8){const m=Math.hypot(p.x-(h.lx||0),p.z-(h.lz||0));if(m<.8)h.side=.9;h.lx=p.x;h.lz=p.z;h.sk=0}
 let mx=dx/l,mz=dz/l;if(h.side>0){h.side-=dt;const s=h.sd||(h.sd=Math.random()<.5?1:-1);mx=mx*.3-dz/l*s;mz=mz*.3+dx/l*s;const n=Math.hypot(mx,mz);mx/=n;mz/=n}
 const v=5.3;p.x+=mx*v*dt;p.z+=mz*v*dt;push(p,.4);turn(e.g,Math.atan2(mx,mz),10,dt);anim(e.g,dt,false)}
function opHvtGone(){const h=OPS.hv,e=h.e,i=en.indexOf(e);if(i>=0){scene.remove(e.g);en.splice(i,1)}
 h.gone=1;h.mk.visible=false;h.car.userData.go=1;tone(300,200,.3,.12,'sawtooth');opEnd(false,tl('🎖️ القائد ركب السيارة وهرب! المهمة فشلت','🎖️ The commander reached the car and escaped! Mission failed'));txt('ops','🎖️ ✗')}
function opHvtTick(dt){const h=OPS.hv,e=h.e,pp=P.position;h.t+=dt;
 if(h.car.userData.go){const c=h.car;c.position.x+=Math.sin(c.rotation.y)*14*dt;c.position.z+=Math.cos(c.rotation.y)*14*dt;if(Math.abs(c.position.x)>90||Math.abs(c.position.z)>90)c.visible=false}
 if(OPS.done||OPS.fail)return;
 if(e.hp<=0||en.indexOf(e)<0){h.mk.visible=false;MS.hvt=1;cash+=500;gold+=6;opEnd(true,tl('🎖️ وقّعت القائد! +500 💵 +6 🪙 · المهمة نجحت ✅','🎖️ Commander down! +500 💵 +6 🪙 · Mission complete ✅'));txt('ops','🎖️ ✅');return}
 const p=e.g.position,d=Math.hypot(pp.x-p.x,pp.z-p.z);h.mk.position.set(p.x,2.9+Math.sin(h.t*5)*.2,p.z);h.mk.rotation.y+=dt*3;
 if(!h.run&&(e.spot||d<22||e.hp<e.hm)){h.run=true;h.path=opPath([p.x,p.z],h.E)||h.path0||[[p.x,p.z],h.E];h.wi=1;e.spot=1;for(const q of en)if(q.op&&q!==e&&dd(q.g.position,p)<14)q.spot=1;
  play('alert',.9);tone(700,900,.2,.12,'square');toast(tl('🎖️ القائد عم يهرب لسيارته! الحقو واقتلو قبل ما يوصل','🎖️ The commander is running for his car! Catch him before he gets there'),4000)}
 const left=h.run?Math.hypot(h.E[0]-p.x,h.E[1]-p.z):0;
 txt('ops','🎖️ '+(h.run?tl('القائد هربان! بعدو ','Commander fleeing! ')+Math.round(left)+tl('م عن سيارتو',' m from his car')+' · '+tl('إنت ','you ')+Math.round(d)+tl('م','m'):tl('اقتل القائد 🎖️ · ','Kill the commander 🎖️ · ')+Math.round(d)+tl('م · إذا حسّ فيك بيهرب',' m · he runs if he notices you')))}
function boomAt(x,y,z,big){SND.boom();if(state!=='menu'&&Math.hypot(x-P.position.x,z-P.position.z)<(big?22:12))buzz(big?[60,40,90]:50);shakeT=Math.max(shakeT||0,big?.5:.3);blast3d(x,y,z,big?1.25:.85)}
let shakeT=0;
/* ===== زعيم القيادة (المراحل 30، 40 … 90): شريط صحة، دخلة، قنابل بتبيّن دايرتها عالأرض قبل ما تنفجر، تعزيزات، وغضب لما تنزل صحته ===== */
let BGR=[],BOSSI=0;const BRM=new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide});
function bossMake(e){e.cb=1;e.hp=Math.round(e.hp*1.4);e.g.scale.setScalar(1.6);e.bt=4;e.ph=0;e.rage=0;
 const r=new THREE.Mesh(new THREE.RingGeometry(.55,.75,28),BRM.clone());r.rotation.x=-Math.PI/2;r.position.y=.06;r.material.opacity=.7;e.g.add(r);e.aura=r}
function bossName(e){return e.cb?lvl().f:lvl().queen?tl('ملكة الفضائيين','The Alien Queen'):tl('الزعيم المدرّع','The armored boss')}
function bossClear(){for(const b of BGR){scene.remove(b.m);scene.remove(b.r)}BGR=[];BOSSI=0;sty('bossb','display','none');sty('bossin','display','none')}
function bossIntro(e){BOSSI=1;const el=$('bossin');el.querySelector('small').textContent=tl('☠️ زعيم القيادة','☠️ CHAPTER BOSS');el.querySelector('b').textContent=bossName(e);
 el.querySelector('em').textContent=bsEm(e)||tl('انتبه للدواير الحمرا عالأرض: قنابل جايتك','Watch the red circles on the ground: grenades incoming');
 el.style.display='none';void el.offsetWidth;el.style.display='flex';setTimeout(()=>{if(BOSSI)el.style.display='none'},3500);
 tone(70,45,1.4,.55,'sawtooth');tone(105,70,1.4,.3,'square',.05);noise(1,.25,300,'lowpass');buzz([80,60,120])}
function bossThrow(e,n){const p=P.position,o=e.g.position;
 for(let i=0;i<n;i++){const a=Math.random()*6.283,r=i?rnd(1.5,3.6):rnd(0,1),x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  const m=sph(.22,lam(0x3a4a2a),o.x,2.4,o.z);scene.add(m);const ring=new THREE.Mesh(geo('bring',()=>new THREE.RingGeometry(2.6,3,32)),BRM.clone());ring.rotation.x=-Math.PI/2;ring.position.set(x,.07,z);scene.add(ring);
  BGR.push({m,r:ring,x0:o.x,z0:o.z,x,z,t:-i*.18,T:1.35})}
 tone(300,120,.25,.25,'triangle')}
function bossTick(dt){const b=en.find(e=>e.boss&&e.hp>0),bar=$('bossb');
 for(let i=BGR.length-1;i>=0;i--){const g=BGR[i];g.t+=dt;const k=Math.max(0,Math.min(1,g.t/g.T));g.m.position.set(g.x0+(g.x-g.x0)*k,2.4*(1-k)+Math.sin(k*Math.PI)*5+.2*k,g.z0+(g.z-g.z0)*k);
  g.r.material.opacity=.25+.45*Math.abs(Math.sin(g.t*9));g.r.scale.setScalar(1.15-.15*k);
  if(g.t>=g.T){scene.remove(g.m);scene.remove(g.r);BGR.splice(i,1);boomAt(g.x,.4,g.z);spark(g.x,.4,g.z,0x6a5a40,10,4,.6,1.4);
   const d=Math.hypot(P.position.x-g.x,P.position.z-g.z);if(state==='play'&&d<3&&P.position.y<2.5&&!(INV>0)){const v=Math.round(28*(1-d/4.5)*armM()*(tankOn()?.3:CAR&&CAR.on?.5:1));hp-=v;SND.hurt();hurtDir(g.x-P.position.x,g.z-P.position.z);toast('💥 '+tl('قنبلة الزعيم! −','Boss grenade! −')+v)}}}
 const show=b&&state==='play'&&(b.cb||b.hp<b.hp0||Math.hypot(b.g.position.x-P.position.x,b.g.position.z-P.position.z)<45);
 bar.style.display=show?'block':'none';if(!b){if(BOSSI===1&&state==='play'&&lvl().cboss&&MS.boss){BOSSI=2;const g=20+Math.round(mission/2);gold+=g;toast('🏆 '+tl('هزمت زعيم القيادة! +','Chapter boss defeated! +')+g+' 🪙');buzz([60,40,60,40,150]);hud();save()}return}
 if(show){txt2(bar.querySelector('.bn'),'☠️ '+bossName(b));bar.querySelector('i>i').style.width=Math.max(0,b.hp/b.hp0*100)+'%';bar.classList.toggle('rage',!!b.rage)}
 if(!b.cb||state!=='play')return;if(!BOSSI&&jumped&&P.position.y<1)bossIntro(b);
 b.aura.material.opacity=.45+.3*Math.sin(performance.now()/180);const f=b.hp/b.hp0;
 if(b.ph<1&&f<=.66||b.ph<2&&f<=.33){b.ph++;for(let i=0;i<3;i++){spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(b.g.position.x+rnd(-4,4),0,b.g.position.z+rnd(2,5))}
  toast('📢 '+tl('الزعيم طلب تعزيزات!','The boss called reinforcements!'));tone(500,500,.18,.2,'square');tone(500,500,.18,.2,'square',.3)}
 if(!b.rage&&f<=.33){b.rage=1;b.aura.material.color.set(0xff0000);toast('😡 '+tl('الزعيم عصّب: صار يطخ ويقصف أسرع','The boss is enraged: faster fire and grenades'));tone(60,40,1,.5,'sawtooth')}
 if(b.rage)b.cd-=dt*.6;
 const d=Math.hypot(b.g.position.x-P.position.x,b.g.position.z-P.position.z);if(d<40&&P.position.y<4){b.bt-=dt;if(b.bt<=0){b.bt=b.rage?rnd(4.2,5.2):rnd(6.5,8.5);bossThrow(b,b.rage?5:3)}}}
/* ===== القتال القريب: زر بيطلع لما يكون في عدو قريب. من ورا ظهره (أو إذا ما انتبهلك) بتسقطه بصمت.
   القبضة: الضربة التالتة رمية. العصاية بتدوّخ. السيف: التالتة دايرية، وبالكبسة المطوّلة بتصدّ الرصاص من قدّامك ===== */
const MCB={t:9,k:0,sw:0,tg:null,done:1,td:0,blk:0,hand:0,idle:0,spin:0};let BLKE=1,MHINT=0,MTHR=0;
const vehNow=()=>!!(CAR&&CAR.on)||gliderOn()||horseOn()||tankOn()||heliOn()||jetOn()||(typeof boatOn==='function'&&boatOn());
function meleeTarget(){const w=MW[MEL.eq],p=P.position;let best=null,bd=w.r+.3;
 for(const e of en){if(e.hp<=0||e.wc||e.fly)continue;const q=e.g.position;if(Math.abs(q.y-p.y)>1.3)continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd){bd=d;best=e}}return best}
function behind(e){const q=e.g.position,d=Math.hypot(P.position.x-q.x,P.position.z-q.z)||1,ry=e.g.rotation.y;return(Math.sin(ry)*(P.position.x-q.x)+Math.cos(ry)*(P.position.z-q.z))/d<-.25}
const canTD=e=>!e.boss&&!e.queen&&(behind(e)||!e.spot);
function meleeHand(on){const u=P.userData;if(on===MCB.hand)return;MCB.hand=on;if(on){u.gun.visible=false;u.hold.forEach((q,k)=>q.visible=k===0);u.w=-1;for(const n of ['stick','sword'])if(held[n])held[n].visible=MEL.eq===n}
 else{for(const n of ['stick','sword'])if(held[n])held[n].visible=false;u.arms.rotation.x=0;u.gun.visible=true;arm(P,W[wi].slot)}}
function meleeOK(){return state==='play'&&!vehNow()&&!P.userData.climb&&!P.userData.swim&&!CHOP&&P.position.y<2.5}
function meleePress(){if(!meleeOK())return;const tg=meleeTarget();if(tg){meleeHit(tg);return}if(MEL.eq==='sword'){MCB.blk=1;meleeHand(true)}}
function meleeRelease(){if(MCB.blk){MCB.blk=0;MCB.idle=0}}
function meleeHit(tg){const w=MW[MEL.eq];if(MCB.sw>0||MCB.t<w.cd)return;MCB.k=MCB.t>.95?1:MCB.k%3+1;MCB.t=0;MCB.tg=tg;MCB.done=0;MCB.td=canTD(tg)?1:0;MCB.spin=MEL.eq==='sword'&&MCB.k===3&&!MCB.td;
 MCB.sw=MCB.spin?.36:MCB.td?.42:.3;const q=tg.g.position,p=P.position;P.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);meleeHand(true);
 const d=Math.hypot(q.x-p.x,q.z-p.z),k=Math.min(.35,Math.max(0,d-1.1)),nx=p.x+Math.sin(P.rotation.y)*k,nz=p.z+Math.cos(P.rotation.y)*k;if(free(nx,nz,.4)){p.x=nx;p.z=nz}
 noise(.13,.22,MEL.eq==='fist'?1200:2200,'bandpass');if(MCB.td){tg.stun=Math.max(tg.stun||0,.6)}}
function meleeImpact(){const w=MW[MEL.eq],dmg=w.d*(1+ML()*.08)*dmgM(),p=P.position,list=[];
 if(MCB.spin){for(const e of en)if(e.hp>0&&!e.wc&&!e.fly&&Math.abs(e.g.position.y-p.y)<1.3&&Math.hypot(e.g.position.x-p.x,e.g.position.z-p.z)<3.3)list.push(e)}
 else if(MCB.tg&&MCB.tg.hp>0&&Math.hypot(MCB.tg.g.position.x-p.x,MCB.tg.g.position.z-p.z)<w.r+.7)list.push(MCB.tg);
 if(!list.length){tone(260,180,.06,.08,'triangle');return}
 for(const e of list){const q=e.g.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;
  if(MCB.td&&e===MCB.tg){e.hp=0;MS.td=(MS.td||0)+1;dayAdd('td',1);tone(180,60,.18,.35,'sine');noise(.1,.3,500,'lowpass');spark(q.x,1.2,q.z,0x8a1c14,8,2,.4);
   if(!MS.tdT){MS.tdT=1;toast(tl('🤫 إسقاط صامت! الباقيين ما انتبهوا','🤫 Silent takedown! The others did not notice'))}}
  else{const k3=MCB.k===3,m=k3?2:1;e.hp-=dmg*m;e.fl=.08;foeFlash(e,true);e.spot=1;SND.flesh(1);SND.hitm();spark(q.x,1.3,q.z,MEL.eq==='sword'?0xd8e4ee:0x8a1c14,6,2.5,.35);
   if(e.hp>0)dmgNum(q.x,2.1,q.z,Math.round(dmg*m*10),k3?'c':'');shakeT=Math.max(shakeT||0,k3?.25:.12);
   const heavy=e.boss||e.queen;
   if(!heavy&&MEL.eq==='fist'&&k3&&e.hp>0){let L=3.4,x1,z1;do{x1=q.x+dx/d*L;z1=q.z+dz/d*L;L-=.5}while(L>.8&&!free(x1,z1,.5));e.fly={t:0,T:.55,x0:q.x,z0:q.z,x1,z1};e.stun=1.7;
    if(!MTHR){MTHR=1;toast(tl('🤼 رمية!','🤼 Throw!'))}}
   else if(!heavy){const L=k3?1.4:.45,x1=q.x+dx/d*L,z1=q.z+dz/d*L;if(free(x1,z1,.5)){q.x=x1;q.z=z1}e.stun=Math.max(e.stun||0,MEL.eq==='stick'?(k3?1.6:.7):k3?.8:.3)}}
  if(e.hp<=0){MS.k.m=(MS.k.m||0)+1;e.lw=null;SND.kill()}}
 buzz(MCB.k===3?35:20)}
function meleeBlock(b,p){if(b.team||!MCB.blk||MEL.eq!=='sword'||BLKE<.2||dd(p,P.position)>.95)return false;
 if(b.vx*Math.sin(P.rotation.y)+b.vz*Math.cos(P.rotation.y)>=0)return false;BLKE-=.2;tone(2600,1500,.07,.2,'triangle');spark(p.x,1.3,p.z,0xfff2a0,6,3,.25);MS.blk=(MS.blk||0)+1;
 if(BLKE<.2)toast(tl('😮‍💨 تعبت من الصد، استنّى شوي','😮‍💨 Too tired to block, wait a moment'));return true}
/* ===== القنبلة اليدوية: 3 بكل مرحلة (من المرحلة 2). بتنرمى عأقرب عدو قدّامك (أو 13 متر لقدّام)، بتطير بقوس، وبتنفجر بعد نص ثانية من ما توقع ===== */
const GRN={n:3,max:3,cd:0,list:[]},GRN_LV=2,GR_R=4.4;
function grenOK(){return state==='play'&&mission>=GRN_LV&&!vehNow()&&!P.userData.climb&&!P.userData.swim&&!CHOP&&!SCOPE}
function grenTarget(){const p=P.position;let best=null,bd=24;for(const e of en){if(e.hp<=0||e.wc)continue;const q=e.g.position,d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd&&d>2.5&&sight(p,q)){bd=d;best=e}}
 if(best)return{x:best.g.position.x,z:best.g.position.z};const ry=P.rotation.y;let d=13;while(d>3&&!free(p.x+Math.sin(ry)*d,p.z+Math.cos(ry)*d,.3))d-=1;return{x:p.x+Math.sin(ry)*d,z:p.z+Math.cos(ry)*d}}
function grenThrow(tt){if(!grenOK()||GRN.n<=0||GRN.cd>0)return;const t=tt||grenTarget(),p=P.position,dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz);
 P.rotation.y=Math.atan2(dx,dz);GRN.n--;GRN.cd=1;play('pin',.55);setTimeout(()=>play('p_throw',.65,rnd(.95,1.08)),130);setTimeout(()=>{const q=en.find(q=>q.hp>0&&dd(q.g.position,t)<8);if(q)shout('run',q.g.position)},550);const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshPhongMaterial({color:0x4f6a30,shininess:20}));b.scale.y=1.2;g.add(b);
 const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.08,8),new THREE.MeshPhongMaterial({color:0x9aa3ab}));c.position.y=.2;g.add(c);const L=new THREE.Mesh(new THREE.SphereGeometry(.035,6,4),new THREE.MeshBasicMaterial({color:0xff3322}));L.position.y=.26;g.add(L);
 const y0=p.y+1.7;g.position.set(p.x+Math.sin(P.rotation.y)*.4,y0,p.z+Math.cos(P.rotation.y)*.4);scene.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R-.25,GR_R,40),new THREE.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(t.x,.06,t.z);scene.add(ring);
 GRN.list.push({g,L,ring,x0:g.position.x,z0:g.position.z,y0,x1:t.x,z1:t.z,T:.55+d*.035,h:2+d*.14,t:0,fuse:-1});noise(.12,.25,900,'bandpass');tone(900,500,.08,.06,'triangle')}
function grenBoom(o){const x=o.x1,z=o.z1;boomAt(x,.5,z,true);spark(x,.4,z,0x6a5a48,14,4,.6,1.6);if(!o.foe)MS.gr=(MS.gr||0)+1;
 for(const e of en){if(e.hp<=0||e.wc)continue;const q=e.g.position,d=Math.hypot(q.x-x,q.z-z);if(d>GR_R)continue;const f=1-d/GR_R*.6,dm=9*f*dmgM()*(e.boss?.6:1);e.hp-=dm;e.spot=1;e.fl=.1;foeFlash(e,true);e.lw=null;e.ld=dd(P.position,q);dmgNum(q.x,2.1,q.z,Math.round(dm*10),'c');if(e.hp<=0&&!o.foe)MS.k.g=(MS.k.g||0)+1}
 nxBlast(x,z,GR_R,9*dmgM());for(const c of camps)if(!c.down&&Math.hypot(c.x-x,c.z-z)<GR_R*.8)c.hp-=c.hp;
 if(base&&base.hp>0&&Math.abs(x-base.position.x)<6&&Math.abs(z-base.position.z)<6)base.hp-=Math.max(4,base.hp*.25);
 for(let mi=mines.length-1;mi>=0;mi--){const m=mines[mi];if(Math.hypot(m.x-x,m.z-z)<GR_R){boomAt(m.x,.3,m.z,false);scene.remove(m.g);mines.splice(mi,1)}}
 const pd=Math.hypot(P.position.x-x,P.position.z-z);if(pd<GR_R*.8&&INV<=0&&!tankOn()){{const v=(o.foe?40*EDM():26)*(1-pd/(GR_R*.8))*armM();if(o.foe)pHit(v);else hp-=v}SND.hurt();if(o.foe)hurtDir(P.position.x-x,P.position.z-z)}}
function grenTick(dt){GRN.cd=Math.max(0,GRN.cd-dt);if(GAIM){if(grenOK())gaimDraw();else gaimEnd(false)}for(let i=GRN.list.length-1;i>=0;i--){const o=GRN.list[i];
  if(o.fuse<0){o.t+=dt;const k=Math.min(1,o.t/o.T);o.g.position.set(o.x0+(o.x1-o.x0)*k,o.y0*(1-k)+.15*k+Math.sin(k*Math.PI)*o.h,o.z0+(o.z1-o.z0)*k);o.g.rotation.x+=dt*12;o.g.rotation.z+=dt*7;if(k>=1){o.fuse=o.foe?1:.55;o.g.rotation.set(0,0,Math.PI/2);noise(.06,.12,2600,'bandpass')}}
  else{o.fuse-=dt;o.L.visible=Math.floor(o.fuse*14)%2===0;o.ring.material.opacity=.35+.3*Math.sin(o.fuse*30);if(o.fuse<=0){grenBoom(o);scene.remove(o.g);scene.remove(o.ring);GRN.list.splice(i,1)}}}
 const b=$('grenB'),on=grenOK();b.style.display=on?'flex':'none';if(on){if(!GRN.hint&&!localStorage.getItem('mk_ghint')&&MS.t>13){GRN.hint=1;localStorage.setItem('mk_ghint','1');toast(tl('💣 جديد: قنابل يدوية! اكبس الزر واسحب لتختار مكان الرمي، أو كبسة سريعة عأقرب عدو. معك 3 بكل مرحلة','💣 New: hand grenades! Press and drag the button to pick the spot, or tap to hit the nearest enemy. 3 per level'),6500)}txt('grenN',GRN.n);b.classList.toggle('none',GRN.n<=0);b.classList.toggle('cd',GRN.n>0&&GRN.cd>0);
  const now=performance.now();if(!(now<b._pt)){b._pt=now+700;const w=$('swap').getBoundingClientRect();if(w.width){b.style.right=Math.round(innerWidth-w.left+12)+'px';b.style.bottom=Math.round(innerHeight-w.bottom+(w.height-b.offsetHeight)/2)+'px'}}}}
function grenClear(){dustClear();if(typeof GAIM!=='undefined'&&GAIM)gaimEnd(false);for(const o of GRN.list){scene.remove(o.g);scene.remove(o.ring)}GRN.list.length=0;GRN.n=GRN.max;GRN.cd=0}
/* التصويب بالسحب: كبسة وسحب = دايرة عالأرض + خط الطيران، بتشيل إصبعك بيرمي عليها. كبسة سريعة = أقرب عدو. ترجع عالزر وتشيل = إلغاء */
let GAIM=null;const GA_K=.035,GA_MAX=20;
function gaimMake(){const g=new THREE.Group(),M=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
 const ring=new THREE.Mesh(new THREE.RingGeometry(GR_R-.18,GR_R,48),M(0xff5a2a,.85));ring.rotation.x=-Math.PI/2;const disc=new THREE.Mesh(new THREE.CircleGeometry(GR_R-.18,48),M(0xff5a2a,.16));disc.rotation.x=-Math.PI/2;
 const dot=new THREE.Mesh(new THREE.CircleGeometry(.28,20),M(0xffffff,.9));dot.rotation.x=-Math.PI/2;dot.position.y=.01;const ring2=new THREE.Group();ring2.add(ring,disc,dot);ring2.renderOrder=5;
 const dots=[];for(let i=0;i<16;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.09,6,4),M(0xffffff,.85));g.add(d);dots.push(d)}g.add(ring2);scene.add(g);return{g,ring:ring2,dots}}
function gaimDraw(){const a=GAIM,p=P.position;let dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);
 if(d>GA_MAX){a.x=p.x+dx/d*GA_MAX;a.z=p.z+dz/d*GA_MAX;dx=a.x-p.x;dz=a.z-p.z;d=GA_MAX}
 a.v.ring.position.set(a.x,.07,a.z);const y0=p.y+1.7,h=2+d*.14;a.v.dots.forEach((o,i)=>{const t=(i+1)/(a.v.dots.length+1);o.position.set(p.x+dx*t,y0*(1-t)+h*4*t*(1-t)+.1,p.z+dz*t)});
 a.v.ring.children[0].material.color.setHex(a.cancel?0x888888:0xff5a2a);a.v.dots.forEach(o=>o.visible=!a.cancel)}
function gaimEnd(throwIt){const a=GAIM;if(!a)return;GAIM=null;scene.remove(a.v.g);$('grenB').classList.remove('aim');if(throwIt)grenThrow(a.moved?{x:a.x,z:a.z}:null)}
$('grenB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(GRN.n<=0){toast(tl('💣 خلصت القنابل، بترجع 3 بالمرحلة الجاية','💣 Out of grenades: 3 more next level'));return}
 if(!grenOK()||GRN.cd>0||GAIM)return;try{e.target.closest('button').setPointerCapture(e.pointerId)}catch(_){}
 const t=grenTarget();GAIM={id:e.pointerId,sx:e.clientX,sy:e.clientY,bx:t.x,bz:t.z,x:t.x,z:t.z,moved:0,cancel:0,v:gaimMake()};$('grenB').classList.add('aim');gaimDraw()});
$('grenB').addEventListener('pointermove',e=>{const a=GAIM;if(!a||e.pointerId!==a.id)return;e.preventDefault();const dx=e.clientX-a.sx,dy=e.clientY-a.sy;if(Math.hypot(dx,dy)>10)a.moved=1;
 const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);a.x=a.bx+(rx*dx-fx*dy)*GA_K;a.z=a.bz+(rz*dx-fz*dy)*GA_K;
 const r=$('grenB').getBoundingClientRect();a.cancel=a.moved&&e.clientX>r.left-6&&e.clientX<r.right+6&&e.clientY>r.top-6&&e.clientY<r.bottom+6;gaimDraw()});
$('grenB').addEventListener('pointerup',e=>{const a=GAIM;if(!a||e.pointerId!==a.id)return;e.preventDefault();e.stopPropagation();gaimEnd(!a.cancel);if(a.cancel)toast(tl('↩️ لغيت الرمية','↩️ Throw cancelled'),1200)});
$('grenB').addEventListener('pointercancel',()=>gaimEnd(false));
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='g')grenThrow()});
/* ===== إعادة المرحلة والرجوع للشاشة الرئيسية بنص اللعب (كبستين للتأكيد، لحتى ما تنكبس بالغلط) ===== */
const playing=()=>state==='play'||state==='fall'||state==='drop';
function leaveLevel(){carOut(true);horseOut(true);gliderOut(true);sty('horseB','display','none');heliOut(true);jetGround();tankOut(true);boatOut(true);sty('heliB','display','none');sty('carB','display','none');if(plane)engineStop();setScope(false);
 fb=false;covered=false;for(const k in K)K[k]=false;meleeClear();sty('rstHint','display','none');$('gearP').classList.remove('open');state='menu';sty('grenB','display','none');sty('tmr','display','none');$('toast').style.opacity=0;try{CG.call('game','gameplayStop')}catch(e){}}
function restartLevel(){leaveLevel();startMission()}
function goHome(){leaveLevel();save();intro()}
function askTwice(id,msg,fn){const b=$(id);if(b.classList.contains('ask')){clearTimeout(b._t);b.classList.remove('ask');fn();return}
 for(const o of ['rstB','homeB']){$(o).classList.remove('ask');clearTimeout($(o)._t)}b.classList.add('ask');toast(msg,3000);b._t=setTimeout(()=>b.classList.remove('ask'),3000)}
$('rstB').onclick=e=>{e.stopPropagation();if(playing())askTwice('rstB',tl('🔄 اكبس مرة تانية لتعيد المرحلة من أولها','🔄 Tap again to restart the level'),restartLevel)};
$('homeB').onclick=e=>{e.stopPropagation();if(playing())askTwice('homeB',tl('🏠 اكبس مرة تانية لترجع للشاشة الرئيسية (تقدّم المرحلة بيروح)','🏠 Tap again to go to the home screen (level progress is lost)'),goHome)};
$('rstHint').onclick=e=>{e.stopPropagation();restartLevel()};
/* إذا الشرط صار مستحيل (ما ضل أعداء كفاية، خلص الوقت، أو انصبت بشرط الصحة) منقول للاعب ومنعطيه زر يعيد */
function goalDead(){const g=goal(mission);if(!g||reqOk(mission)||MS.won)return'';const need=typeof g.n==='function'?g.n():g.n,have=Math.min(need,g.v());
 if(g.lim&&MS.t>g.lim)return tl('⌛ خلص الوقت ومش رح يتحقق الشرط','⌛ Time is up: the objective can no longer be met');
 if(/صحتك/.test(g.t)&&MS.minHp<.5)return tl('❤️ صحتك نزلت تحت النص، الشرط راح','❤️ Your health dropped below half: the objective is lost');
 if(/^اقتل \d/.test(g.t)&&need-have>en.filter(e=>e.hp>0).length)return tl('🎯 ما ضل أعداء كفاية لتحقيق الشرط','🎯 Not enough enemies left to meet the objective');return''}
function rstTick(){const on=playing();sty('rstB','display',on?'block':'none');sty('homeB','display',on?'block':'none');const h=$('rstHint');
 if(state!=='play'){if(h.style.display!=='none')h.style.display='none';return}const now=performance.now();if(now<h._pt)return;h._pt=now+1000;const why=goalDead();
 if(why){const t=why+' · '+tl('🔄 أعد المرحلة','🔄 Restart level');if(h.textContent!==t)h.textContent=t;if(h.style.display==='none'){h.style.display='block';buzz&&buzz(40)}}else if(h.style.display!=='none')h.style.display='none'}


/* ===== مرحلة القطار (27 و77): قطار عدو ماشي بالصحرا. بتبلّش عآخر عربة، بتقاتل عربة عربة لقدّام، بتقتل السائق،
   بتزرع عبوة بالقاطرة قبل ما يوصل الجسر. القطار واقف بالمكان والأرض هي اللي بتمشي تحته */
const TRZ=-600,GY=-4.2;let TRN=null,TRM=null,TRL=0;
/* القطار: DRB 01.10 Steam Locomotive (low poly) · Götz von Berlichingen · CC BY 4.0. القتال عالسطوح.
   المقاطع من ورا لقدّام (z محلي): عربة العفش، عربة ركاب، عربة المطعم، عربة ركاب، الفحم (التندر)، والقاطرة */
const TRSEG=[[40,19.4],[19.4,-6.55],[-6.55,-34.55],[-34.55,-60.45],[-60.45,-68.9]],TRLOCO=[-68.9,-85.5];
const isTrain=()=>!!lvl().train;
function loadTrain(){if(TRM||TRL)return;TRL=1;fetch('vehicles/train.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);
  /* كل العربات بنفس علوّ السطح (عربة الركاب)، والدواليب بتضل عالسكة */
  const H=231.64+165.06;m.traverse(o=>{if(['Tender','Mitropa','Baggage'].includes(o.name)){const bb=new THREE.Box3().setFromObject(o),k=H/(bb.max.y+165.06);o.scale.y*=k;o.position.y+=-165.06*(1-k)}});
  /* السطوح كانت فاتحة كتير من فوق: منغمّق العربات شوي */
  m.traverse(o=>{if(['Wagon1','Wagon2','Mitropa','Baggage','Tender'].includes(o.name))o.traverse(q=>{if(q.isMesh){q.material=q.material.clone();q.material.color.setRGB(.62,.6,.58)}})});
  const w=new THREE.Group();m.rotation.y=Math.PI;m.scale.setScalar(.01);m.position.set(0,-2.3164,-76.75);w.add(m);w.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});TRM=w;
  if(TRN&&!TRN.model)trainModel(TRN)},e=>{console.warn('train',e);TRL=0})).catch(e=>{console.warn('train',e);TRL=0})}
function trainModel(T){if(!TRM)return;T.model=TRM.clone();T.G.add(T.model);if(T.fb){T.G.remove(T.fb);T.fb=null}}
function trClear(){if(!TRN)return;for(const o of TRN.objs)scene.remove(o);for(const c of TRN.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}TRN=null;sty("trnB","display","none")}
function startTrain(){trClear();loadTrain();for(const e of en){scene.remove(e.g);if(e.laser)scene.remove(e.laser)}en.length=0;
 const T={objs:[],cv:[],v:16,t:0,plant:0,done:false,wt:0,props:[],clk:0};TRN=T;
 const G=new THREE.Group();G.position.z=TRZ;scene.add(G);T.objs.push(G);T.G=G;
 const C=(x,z,hx,hz,low)=>{const c={x,z:z+TRZ,hx,hz,low:!!low};cov.push(c);T.cv.push(c);return c};
 /* الأرض: رمل بيمشي، سكة، خشب السكة، أعمدة تلغراف، صبّار وصخور */
 const gt=new THREE.TextureLoader().load('t/sand.jpg');gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(30,60);T.gt=gt;
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,600),new THREE.MeshLambertMaterial({map:gt,color:0xe8c9a0}));gr.rotation.x=-Math.PI/2;gr.position.y=GY;gr.receiveShadow=true;G.add(gr);
 const bed=new THREE.Mesh(new THREE.PlaneGeometry(4.2,600),new THREE.MeshLambertMaterial({color:0x6b5d4f}));bed.rotation.x=-Math.PI/2;bed.position.y=GY+.04;G.add(bed);
 [-.75,.75].forEach(x=>bx(.1,.14,600,0x8d8f93,x,-4.04,0,G));
 const SL=new THREE.Group();G.add(SL);T.sl=SL;{const n=400,m=new THREE.InstancedMesh(new THREE.BoxGeometry(2.6,.12,.26),lam(0x4a3426),n);for(let i=0;i<n;i++){dum.position.set(0,GY+.1,-160+i*.8);dum.rotation.set(0,0,0);dum.scale.set(1,1,1);dum.updateMatrix();m.setMatrixAt(i,dum.matrix)}m.instanceMatrix.needsUpdate=true;SL.add(m)}
 const prop=(o,x,z)=>{o.position.set(x,GY,z);G.add(o);T.props.push(o);return o};
 for(let z=-160;z<160;z+=32){const g=new THREE.Group();cyl(.12,.15,8,0x5b4636,0,4,0,g);bx(1.8,.12,.12,0x5b4636,0,7.4,0,g);prop(g,-6,z)}
 for(let i=0;i<46;i++){const side=i%2?1:-1,x=side*rnd(8,90),z=rnd(-160,160),g=new THREE.Group();
  if(Math.random()<.45){cyl(.28,.32,rnd(1.6,3),0x4f7a3a,0,1,0,g);if(Math.random()<.7){const a=cyl(.18,.2,1,0x4f7a3a,.45,1.4,0,g);a.rotation.z=-.6}}
  else{const r=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.6,2.4)),lam(0x9a6a4a));r.scale.y=.6;r.position.y=.3;g.add(r)}prop(g,x,z)}
 for(let i=0;i<10;i++){const side=i%2?1:-1,h=rnd(14,34);bx(rnd(30,70),h,rnd(30,60),0xb5734e,side*rnd(130,150),h/2+GY,-260+i*55,G)} /* جبال بعيدة ما بتتحرك */
 /* القطار نفسه: الموديل، ولحتى يتحمّل صناديق بسيطة بمكانه */
 if(TRM)trainModel(T);else{const fb=new THREE.Group();for(const [a,b] of TRSEG)bx(3.05,3.9,a-b-.3,0x5a2a22,0,-1.95,(a+b)/2,fb);bx(3,3.4,TRLOCO[0]-TRLOCO[1],0x1e1e22,0,-2.4,(TRLOCO[0]+TRLOCO[1])/2,fb);G.add(fb);T.fb=fb}
 /* حدود السطح: حيطان مخفية عالجنبين، ضهر آخر عربة، والقاطرة قدّام */
 for(const sd of [-1,1])C(sd*1.85,(40+TRLOCO[0])/2,.15,(40-TRLOCO[0])/2);C(0,40.15,1.85,.15);C(0,(TRLOCO[0]+TRLOCO[1])/2-.2,1.7,(TRLOCO[0]-TRLOCO[1])/2);
 /* سواتر عالسطوح: صناديق ذخيرة وأكياس رمل حاطّهن العدو، ودايماً في ممرّ عالجنب التاني */
 const cr=(x,z,s)=>{bx(s,s,s,0x8a6a3a,x,s/2,z,G);bx(s+.04,.12,s+.04,0x5b4428,x,s*.75,z,G);C(x,z,s/2,s/2)};
 const bag=(x,z,w)=>{bx(w,.8,.6,0xa8946a,x,.4,z,G);C(x,z,w/2,.3,true)};
 TRSEG.forEach(([a,b],k)=>{let i=0;for(let z=a-(k?3:7);z>b+2.5;z-=6.5,i++){const sd=(i+k)%2?1:-1;if(k===4)break;(i%3===1?bag(sd*.9,z,1.2):cr(sd*.95,z,.9))}});
 T.wag=TRSEG.map(([a,b])=>(a+b)/2);
 T.chim={x:0,y:1,z:-83.6+TRZ};T.cab={x:0,z:TRLOCO[0]+1.7+TRZ};
 T.ring=new THREE.Mesh(new THREE.RingGeometry(1.38,1.6,40),new THREE.MeshBasicMaterial({color:0xff5544,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));T.ring.rotation.x=-Math.PI/2;T.ring.position.set(0,.07,T.cab.z);scene.add(T.ring);T.objs.push(T.ring);
 G.traverse(o=>{if(o.isMesh&&o!==gr&&o!==bed)o.castShadow=true});
 /* الأعداء: كل ما تقدّم أكتر، وعالفحم قدّام القاطرة السائق (زعيم مدرّع) */
 const hard=mission>50,put=(e,k)=>{const [a,b]=TRSEG[k];for(let q=0;q<200;q++){const x=rnd(-1,1),z=rnd(b+1.5,a-1.5);if(cov.some(o=>inside(o,x,z+TRZ,.7)))continue;e.g.position.set(x,0,z+TRZ);return}e.g.position.set(0,0,(a+b)/2+TRZ)};
 const plan=[[1,'field'],[1,'field'],[1,'rush'],[2,'field'],[2,'snip'],[2,'field'],[2,'rush'],[3,'field'],[3,'field'],[3,'snip'],[3,'rush'],[4,'field']];if(hard)plan.push([2,'field'],[3,'field']);else{plan.splice(2,1);plan.splice(9,1)}
 for(const [k,kind] of plan){spawnEnemy(kind);put(en[en.length-1],k)}
 spawnEnemy('field');{const e=en[en.length-1];e.boss=true;e.hp=40+8*ML();e.g.scale.setScalar(1.3);e.g.position.set(.5,0,T.cab.z+1.2);T.boss=e}
 total=en.length;medBag(-.6,T.wag[2]+TRZ+3);
 P.position.set(0,0,37+TRZ);P.rotation.y=Math.PI;P.visible=true;jumped=true;fx=0;fz=-1;state='play';
 setTimeout(()=>{if(TRN===T&&state==='play')toast(tl('🚆 نطّيت عسطح القطار! قاتل لقدّام لحتى القاطرة، اقتل السائق وازرع العبوة قبل الجسر 🌉','🚆 You landed on the train roof! Fight forward to the engine, kill the driver and plant the charge before the bridge 🌉'),8000)},600)}
function trainScroll(dt){const T=TRN;T.t+=dt;const d=T.v*dt;T.gt.offset.y+=d/10;T.sl.position.z=(T.sl.position.z+d)%.8;
 for(const o of T.props){o.position.z+=d;if(o.position.z>160)o.position.z-=320}
 T.clk-=dt;if(T.clk<=0&&T.v>2){T.clk=.62*16/T.v;tone(70,50,.05,.06,'square');setTimeout(()=>tone(70,50,.05,.05,'square'),110)}
 if(Math.random()<dt*7)puff(T.chim.x+rnd(-.2,.2),T.chim.y,T.chim.z+rnd(0,.6),rnd(.9,1.5))}
function trainUpdate(dt){const T=TRN;if(!T)return;trainScroll(dt);if(state!=='play'){sty('trnB','display','none');return}const p=P.position,g=goal(mission),left=Math.max(0,(g.lim||240)-MS.t);
 const bossOn=T.boss&&T.boss.hp>0&&en.includes(T.boss),d=Math.hypot(p.x-T.cab.x,p.z-T.cab.z),near=d<1.6;
 T.ring.material.color.setHex(bossOn?0xff5544:0x55ff55);T.ring.material.opacity=.4+.3*Math.abs(Math.sin(T.t*4));
 const lz=p.z-TRZ;let wk=TRSEG.findIndex(([a,b])=>lz<=a&&lz>b)+1;if(wk<1)wk=TRSEG.length;
 /* قيادة القطار: بعد ما تقتل السائق، بتمسك القاطرة وبتوقّفه بالفرامل */
 sty('trnB','display',(near||T.drive)&&!bossOn?'block':'none');txt('trnB',T.drive?tl('🚶 اترك القيادة','🚶 Leave the controls'):tl('🚆 سوق القطار','🚆 Drive the train'));
 if(T.drive){if(bossOn){T.drive=0}else{const thr=-(jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0));T.v=clamp(T.v+(Math.abs(thr)>.12?thr:0)*dt*(thr<0?6:4),0,30);engineVol(.06+T.v*.004,.7+T.v*.016);
  txt('on','🚆 '+Math.round(T.v*3.6)+' '+tl('كم/س · ⬇️ فرامل · وقّفه قبل الجسر','km/h · ⬇️ brake · stop it before the bridge')+' 🌉');sty('bf','width',(1-T.v/16)*100+'%');
  if(T.v<=.05){T.done=true;T.stop=1;T.drive=0;engineStop();sty('trnB','display','none');MS.train=1;state='won';T.wt=0;SND.pick();toast(tl('🛑 وقّفت القطار قبل الجسر!','🛑 You stopped the train before the bridge!'))}}
  if(left<=0&&!T.done){T.drive=0;engineStop()}else return}
 if(near&&!bossOn){T.plant+=dt;if(T.plant>=3){T.done=true;MS.train=1;state='won';T.wt=0;SND.pick();toast(tl('💣 العبوة انزرعت! نطّ!','💣 Charge planted! Jump!'))}}else T.plant=Math.max(0,T.plant-dt);
 txt('on',near&&bossOn?'☠️ '+tl('اقتل السائق أوّل','Kill the driver first'):T.plant>0?'💣 '+tl('عم تزرع العبوة… ','Planting the charge… ')+Math.round(T.plant/3*100)+'%':'🚆 '+tl('العربة ','Car ')+wk+'/'+TRSEG.length+' · '+(bossOn?'☠️ '+tl('السائق بالقاطرة','Driver in the engine'):'💣 '+tl('ازرع العبوة بالدولاب الأخضر','Plant the charge in the green ring'))+' · ⚔️ '+en.length);
 sty('bf','width',(T.plant>0?T.plant/3:(wk-1)/(TRSEG.length-1))*100+'%');
 if(left<=0&&!T.done){state='over';fb=false;SND.lose();T.v=16;show(tl('🌉 القطار قطع الجسر','🌉 The train crossed the bridge'),tl('ما لحقت توقّفه. المرة الجاية اركض أسرع لقدّام، والقنابل بتفتحلك الطريق 💣','You did not stop it in time. Next time push forward faster; grenades clear the way 💣'),tl('إعادة المحاولة','Retry'),startMission);save();CG.call('game','gameplayStop')}}
function trainWin(dt){const T=TRN;if(!T)return;T.wt+=dt;trainScroll(dt);T.v=Math.max(0,T.v-dt*5);
 if(T.wt<.5){P.position.x+=dt*9;P.position.y=Math.sin(T.wt/.5*Math.PI)*1.6}else if(T.wt<1.2){P.position.x=Math.min(P.position.x+dt*6,4.6);P.position.y=Math.max(GY,P.position.y-dt*12)}
 if(!T.stop&&!T.b1&&T.wt>1.1){T.b1=1;for(const e of en.slice())if(Math.abs(e.g.position.z-T.cab.z)<14)e.hp=0;boomAt(0,1,T.cab.z-6,true);SND.boom()}
 if(!T.stop&&!T.b2&&T.wt>1.7){T.b2=1;boomAt(0,1.5,T.cab.z-12,true);boomAt(0,.5,T.cab.z-2,true)}
 if(T.wt>3.4&&!T.fin){T.fin=1;H={time:MS.t,marks:[],found:true};win()}}
/* ===== مراحل متعددة الأطوار: بعد تدمير القاعدة طور بالنص (اختراق حواسيب أو دفاع عن نقطة)، بعدين الجوهرة، وبالآخر الهروب للهليكوبتر =====
   PH.st: '' (الطور الأول العادي) → 'mid' → 'midClr' (اقضِ على الباقيين) → 'done' (الجوهرة) → 'ext' (الهروب) */
const PH={mid:null,ext:false,st:'',list:[],t:0,k:0,wave:0,g:null};
function phOf(m){const g=goal(m);if(isTower()||isTrain()||m<3||(g&&g.lim))return{mid:null,ext:false};return{mid:m%2?'defend':'hack',ext:m>=4}}
function phPlan(){phClear();PH.m=mission;const o=phOf(mission);PH.mid=o.mid;PH.ext=o.ext}
function phClear(){for(const o of PH.list)scene.remove(o);PH.list.length=0;if(PH.g)scene.remove(PH.g);PH.g=null;PH.mid=null;PH.ext=false;PH.st='';PH.t=0;PH.k=0;PH.wave=0;PH.pts=null;PH.alarm=0;PH.m=0}
const phExtra=()=>{const o=phOf(mission);return(o.mid==='defend'?70:o.mid==='hack'?50:0)+(o.ext?35:0)}; /* وقت زيادة لشروط الوقت (نجمة 3 دقايق) */
function phAdd(o){scene.add(o);PH.list.push(o);return o}
function phRing(x,z,r,col){const m=new THREE.Mesh(new THREE.RingGeometry(r-.22,r,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.07,z);return phAdd(m)}
function phSpot(test,tries){for(let i=0;i<(tries||300);i++){const x=rnd(-12,12),z=rnd(-41,GZ-2);if(test(x,z))return[x,z]}return null}
/* الموجات: عدو بيجي من برّا السور وراكض عليك */
function phWave(n){for(let i=0;i<n;i++){if(en.filter(e=>e.hp>0).length>=7)break;spawnEnemy(Math.random()<.45?'rush':'field');const e=en[en.length-1];e.spot=1;e.cd=rnd(1.2,2.6)}}
function phMid(){PH.st='mid';PH.t=0;PH.k=0;PH.wave=4;state='brief';fb=false;
 if(PH.mid==='hack'){PH.pts=[];for(let i=0;i<3;i++){const sp=phSpot((x,z)=>!cov.some(o=>inside(o,x,z,1.3))&&inFort({x,z})&&PH.pts.every(q=>Math.hypot(q.x-x,q.z-z)>7));if(!sp)continue;const [x,z]=sp,g=new THREE.Group();
   bx(1,.7,.6,0x5b4632,0,.35,0,g);bx(.5,.04,.36,0x222a30,0,.72,.05,g);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.48,.32),new THREE.MeshBasicMaterial({color:0x22ff88}));sc.position.set(0,.9,-.12);sc.rotation.x=-.25;g.add(sc);bx(.5,.34,.03,0x222a30,0,.9,-.14,g);
   g.position.set(x,0,z);g.rotation.y=rnd(0,6.3);phAdd(g);const ring=phRing(x,z,1.7,0x22ff88);PH.pts.push({x,z,g,sc,ring,p:0,done:false})}
  show(tl('💻 الطور 2: اخترق الحواسيب','💻 Phase 2: Hack the laptops'),tl('القاعدة طاحت، بس في 3 حواسيب فيها خطط العدو جوّا القلعة.\nوقّف جنب كل واحد لحتى يخلص التحميل (الدولاب الأخضر).\n⚠️ أول ما تبلّش، الإنذار بيضرب وبتوصل تعزيزات!','The base is down, but 3 laptops inside the fort hold enemy plans.\nStand next to each one until the download finishes (green ring).\n⚠️ The moment you start, the alarm sounds and reinforcements arrive!'),tl('يلّا','Go'),()=>{state='play';hide()})}
 else{const x=0,z=-30,g=new THREE.Group();cyl(.06,.06,5,0x8a8f96,0,2.5,0,g);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshPhongMaterial({color:0x2f7de1,side:THREE.DoubleSide}));fl.position.set(.72,4.4,0);g.add(fl);g.userData.fl=fl;
  g.position.set(x,0,z);phAdd(g);PH.pts=[{x,z,ring:phRing(x,z,6,0x4aa8ff)}];PH.need=60;
  show(tl('🚩 الطور 2: احمِ النقطة','🚩 Phase 2: Hold the point'),tl('ركّز العلم الأزرق مكان القاعدة، والعدو جايب تعزيزات ليرجّعها.\nضلّ جوّا الدولاب الأزرق دقيقة كاملة (العدّاد بيمشي بس وانت جوّا).\nخلّي ضهرك للحيط وجهّز القنابل 💣','You planted the blue flag where the base stood, and the enemy is sending reinforcements to take it back.\nStay inside the blue ring for a full minute (the timer only runs while you are inside).\nKeep your back to a wall and get your grenades ready 💣'),tl('يلّا','Go'),()=>{state='play';hide()})}
 SND.pick()}
function phExtract(){PH.st='ext';PH.t=0;PH.k=0;state='play';H.time=MS.t;if(H.gem){H.gem.visible=false}
 let lz=null;for(let r=0;r<40&&!lz;r+=2)for(let k=0;k<12&&!lz;k++){const a=k*Math.PI/6,x=Math.sin(a)*r,z=24+Math.cos(a)*r;let ok=true;for(let q=0;q<=5&&ok;q+=1.5)for(let j=0;j<8;j++){const b=j*Math.PI/4;if(!free(x+Math.sin(b)*q,z+Math.cos(b)*q,.4)){ok=false;break}}if(ok)lz=[x,z]}
 if(!lz)lz=[0,24];PH.pts=[{x:lz[0],z:lz[1],ring:phRing(lz[0],lz[1],5,0x55ff55)}];
 const h=new THREE.Group(),M=0x3c4a2c;const body=new THREE.Mesh(new THREE.SphereGeometry(1.3,14,10),phong(M,30));body.scale.set(1,.85,1.9);h.add(body);bx(.35,.35,3.4,M,0,.35,-2.9,h);bx(.08,1,.6,M,0,.9,-4.5,h);
 cyl(.08,.08,.5,0x222222,0,1.35,0,h);const rot=new THREE.Group();bx(9,.05,.35,0x222222,0,0,0,rot);bx(.35,.05,9,0x222222,0,0,0,rot);rot.position.y=1.6;h.add(rot);h.userData.rot=rot;
 const gl=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),new THREE.MeshPhongMaterial({color:0x9fd8ff,transparent:true,opacity:.6}));gl.position.set(0,.25,1.3);gl.scale.set(1,.7,1);h.add(gl);
 bx(.1,.1,3,0x222222,-.9,-1.05,0,h);bx(.1,.1,3,0x222222,.9,-1.05,0,h);h.position.set(lz[0],34,lz[1]-40);PH.g=h;scene.add(h);
 phWave(3);for(const e of en)e.spot=1;toolUI();state='brief';fb=false;show(tl('🚁 الطور الأخير: اهرب!','🚁 Final phase: Get out!'),tl('معك الجوهرة 💎 والعدو عرف! الهليكوبتر جايي ياخدك.\nاركض للدخان الأخضر وضلّ جوّا الدولاب لحتى تنزل الهليكوبتر.','You have the gem 💎 and the enemy knows! The helicopter is coming for you.\nRun to the green smoke and stay inside the ring until the helicopter lands.'),tl('اركض!','Run!'),()=>{state='play';hide();toolUI()})}
function phTick(dt){if(!PH.st||PH.st==='done'||state!=='play')return;PH.t+=dt;MS.tp=(MS.tp||0)+dt;const p=P.position,alive=en.filter(e=>e.hp>0).length;
 if(PH.st==='mid'&&PH.mid==='hack'){let n=0,near=null;for(const q of PH.pts){if(q.done){n++;continue}const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<1.7){near=q;q.p=Math.min(1,q.p+dt/3.5);
    if(!PH.alarm){PH.alarm=1;PH.wave=1;toast(tl('🚨 الإنذار ضرب! تعزيزات جايّة','🚨 Alarm! Reinforcements incoming'),3000);tone(880,660,.25,.12,'square')}
    if(q.p>=1){q.done=true;q.sc.material.color.setHex(0x2a6cff);q.ring.material.color.setHex(0x2a6cff);SND.pick();n++;toast(tl('💾 تم تحميل الخطط '+n+'/3','💾 Plans downloaded '+n+'/3'))}}
   q.ring.material.opacity=q===near?.55+.35*Math.sin(PH.t*10):.45;q.sc.material.color.setHex(q.done?0x2a6cff:Math.floor(PH.t*3)%2?0x22ff88:0x119955)}
  if(PH.alarm){PH.wave-=dt;if(PH.wave<=0){PH.wave=11;phWave(2)}}const tot=PH.pts.length;
  txt('on',near&&!near.done?'💻 '+tl('عم يحمّل… ','Downloading… ')+Math.round(near.p*100)+'%':'💻 '+tl('اخترق الحواسيب: ','Hack the laptops: ')+n+'/'+tot);sty('bf','width',(near&&!near.done?near.p:n/tot)*100+'%');
  if(n>=tot){PH.st='midClr';toast(tl('✅ الخطط معك! اقضِ على الباقيين','✅ You have the plans! Finish off the rest'))}}
 else if(PH.st==='mid'){const q=PH.pts[0],ins=Math.hypot(p.x-q.x,p.z-q.z)<6;if(ins)PH.k+=dt;PH.wave-=dt;if(PH.wave<=0){PH.wave=7.5;phWave(PH.k>40?3:2)}
  q.ring.material.opacity=ins?.6:.3+.3*Math.abs(Math.sin(PH.t*4));const fl=PH.list[0]&&PH.list[0].userData.fl;if(fl)fl.rotation.y=Math.sin(PH.t*3)*.3;const r=Math.max(0,PH.need-PH.k);
  txt('on',(ins?'🚩 '+tl('صامد! ','Holding! '):'⚠️ '+tl('ارجع للدولاب الأزرق! ','Get back in the blue ring! '))+Math.floor(r/60)+':'+String(Math.ceil(r)%60).padStart(2,'0'));sty('bf','width',PH.k/PH.need*100+'%');
  if(PH.k>=PH.need){PH.st='midClr';SND.pick();toast(tl('🚩 صمدت! اقضِ على الباقيين','🚩 You held it! Finish off the rest'))}}
 else if(PH.st==='midClr'){txt('on','⚔️ '+tl('اقضِ على الأعداء المتبقين: ','Finish the remaining enemies: ')+alive);if(!alive){PH.st='done';for(const o of PH.list)scene.remove(o);PH.list.length=0}}
 else if(PH.st==='ext'){const q=PH.pts[0],d=Math.hypot(p.x-q.x,p.z-q.z),ins=d<5,h=PH.g;if(Math.random()<dt*9)puff(q.x+rnd(-.6,.6),.4,q.z+rnd(-.6,.6),rnd(1,1.8));
  if(h){h.userData.rot.rotation.y+=dt*28;const ty=PH.k>0?Math.max(1.4,34-PH.k*12):30,tz=q.z-(PH.k>0?0:8);h.position.y+=(ty-h.position.y)*Math.min(1,dt*1.6);h.position.z+=(tz-h.position.z)*Math.min(1,dt*.8);h.position.x+=(q.x-h.position.x)*Math.min(1,dt*.8)}
  PH.wave-=dt;if(PH.wave<=0){PH.wave=9;phWave(2)}if(ins)PH.k+=dt;else PH.k=Math.max(0,PH.k-dt*.5);
  txt('on',ins?'🚁 '+tl('الهليكوبتر نازلة… ضلّ هون ','Helicopter landing… stay here ')+Math.max(0,Math.ceil(4-PH.k)):'🚁 '+tl('اركض للدخان الأخضر: ','Run to the green smoke: ')+Math.round(d)+tl(' م',' m'));sty('bf','width',Math.min(1,PH.k/4)*100+'%');
  if(PH.k>=4){PH.st='done';for(const e of en)e.cd=99;SND.chute();state='won';win()}}}
function meleeClear(){grenClear();MCB.sw=0;MCB.blk=0;MCB.t=9;MCB.tg=null;if(MCB.hand)meleeHand(false);BLKE=1}
function meleeBuy(k){const w=MW[k];if(!w)return;if(!MEL.own.includes(k)){if(w.lv&&TOP<w.lv||gold<w.c)return;gold-=w.c;MEL.own.push(k);toast(tl('🛒 اشتريت ','🛒 Bought ')+tl(w.n[0],w.n[1]))}MEL.eq=k;SND.pick();save();hud();renderShop()}
function meleeTick(dt){MCB.t+=dt;if(!MCB.blk)BLKE=Math.min(1,BLKE+dt*.15);const u=P.userData,b=$('meleeB');if(MCB.hand){u.gun.visible=false;for(const n of ['stick','sword'])if(held[n])held[n].visible=MEL.eq===n}
 for(const e of en)if(e.fly){const f=e.fly;f.t+=dt;const k=Math.min(1,f.t/f.T),q=e.g.position;q.x=f.x0+(f.x1-f.x0)*k;q.z=f.z0+(f.z1-f.z0)*k;q.y=Math.sin(k*Math.PI)*1.4;e.g.rotation.x=-k*1.4;
  if(k>=1){q.y=0;e.g.rotation.x=0;e.fly=null;noise(.15,.35,400,'lowpass');spark(q.x,.2,q.z,0xb8a888,10,2.5,.5,1.4);e.hp-=MW.fist.d*(1+ML()*.08)*dmgM()*.8;if(e.hp<=0){MS.k.m=(MS.k.m||0)+1;e.lw=null;SND.kill()}}}
 const ok=meleeOK(),tg=ok?meleeTarget():null,blkOK=ok&&MEL.eq==='sword'&&en.some(e=>e.hp>0&&e.spot&&dd(e.g.position,P.position)<30);
 if(!ok&&(MCB.blk||MCB.sw>0)){MCB.blk=0;MCB.sw=0}
 const show=ok&&(tg||blkOK||MCB.blk);b.style.display=show?'flex':'none';
 if(show){const td=tg&&canTD(tg),ic=td?'skull':MCB.blk||!tg&&blkOK?'shield':MW[MEL.eq].ic;b.classList.toggle('td',!!td);b.classList.toggle('blk',!!MCB.blk);
  const us=b.querySelector('use');if(us.getAttribute('href')!=='#i-'+ic)us.setAttribute('href','#i-'+ic);txt('meleeL',td?tl('إسقاط','Takedown'):!tg?tl('صدّ','Block'):'');
  if(!MHINT&&tg&&!localStorage.getItem('mk_mhint')){MHINT=1;localStorage.setItem('mk_mhint','1');toast(tl('👊 عدو قريب! اكبس زر الضربة (أو F)، ومن ورا ظهره بتسقطه بصمت','👊 Enemy close! Tap the strike button (or F); from behind you take them down silently'))}}
 if(MCB.blk){const e=en.filter(e=>e.hp>0&&e.spot&&dd(e.g.position,P.position)<35&&sight(e.g.position,P.position,e.wc)).sort((a,c)=>dd(a.g.position,P.position)-dd(c.g.position,P.position))[0];if(e)P.rotation.y=Math.atan2(e.g.position.x-P.position.x,e.g.position.z-P.position.z);u.arms.rotation.x=-.85;meleeHand(true);return}
 if(MCB.sw>0){const T=MCB.spin?.36:MCB.td?.42:.3;MCB.sw-=dt;const p=Math.min(1,1-MCB.sw/T);
  if(MEL.eq==='fist'&&!MCB.td)u.arms.rotation.x=-.6*Math.sin(p*Math.PI);
  else u.arms.rotation.x=p<.45?-1.35*Math.sin(p/.45*Math.PI/2):-1.35+1.6*Math.sin((p-.45)/.55*Math.PI/2);
  if(MCB.spin)P.rotation.y+=dt*Math.PI*2/.36;
  if(!MCB.done&&p>=(MCB.spin?.5:.45)){MCB.done=1;meleeImpact()}
  if(MCB.sw<=0){MCB.sw=0;MCB.idle=0;u.arms.rotation.x=0}return}
 if(MCB.hand){MCB.idle+=dt;if(MCB.idle>.6||firingNow())meleeHand(false)}}
const firingNow=()=>!!(fb||K[' ']);
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key.toLowerCase()==='f')meleePress()});addEventListener('keyup',e=>{if(e.key.toLowerCase()==='f')meleeRelease()});
function txt2(el,s){if(el._s!==s){el._s=s;el.textContent=s}}
/* ===== الحطب والنار: اقطع شجر، ولّع نار، والأعداء بيروحوا يتفقّدوها (إلهاء). مهمة جانبية بمراحل الشجر ===== */
let WOOD=0,CHOP=null,FIRES=[],CHOPPED=[],FIREHINT=0;const WOODMAX=4,FIRECOST=2;
const fireSide=m=>m>=4&&m<100&&!sideOn(m)&&!!(THEMES[themeOf(m)]||{}).trees&&!(m<=LV.length&&(LV[m-1].tower||LV[m-1].train||LV[m-1].naval||LV[m-1].queen));
const FLOGM=new THREE.SpriteMaterial({map:fireTex,color:0xffb060,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85});
function fireLure(e){let best=null,bd=1e9;for(const f of FIRES){if(f.t<=0)continue;const d=Math.hypot(f.x-e.g.position.x,f.z-e.g.position.z);if(d<(e.kind==='guard'?40:34)&&d<bd){bd=d;best=f}}
 if(!best)return null;if(!best.ps)best.ps={x:best.x,z:best.z};const a=(en.indexOf(e)*2.399)%6.283;return {f:best,p:{x:best.x+Math.sin(a)*2.2,z:best.z+Math.cos(a)*2.2,y:0}}}
function nearTree(){if(state!=='play'||P.userData.swim||P.position.y>.3)return null;let b=null,bd=2.3;for(const t of trees){if(!t.g.visible||t.fall)continue;const d=Math.hypot(t.x-P.position.x,t.z-P.position.z);if(d<bd){bd=d;b=t}}return b}
function axeHand(on){const u=P.userData;if(!held.axe)return;u.gun.visible=!on;held.axe.visible=on;if(on){u.hold.forEach((q,k)=>q.visible=k===0);u.w=-1}else{u.arms.rotation.x=0;arm(P,W[wi].slot)}}
function startChop(){const t=nearTree();if(!t||CHOP||WOOD>=WOODMAX)return;CHOP={t,tm:0,k:0,sw:0,hp0:hp,p0:{x:P.position.x,z:P.position.z}};P.rotation.y=Math.atan2(t.x-P.position.x,t.z-P.position.z);axeHand(true)}
function lightFire(){if(state!=='play'||WOOD<FIRECOST||P.userData.swim||P.position.y>.3)return;const x=P.position.x+fx*1.6,z=P.position.z+fz*1.6;
 if(!free(x,z,.4)&&!inFort({x,z})){toast(tl('🔥 ما في مكان للنار هون','🔥 No room for a fire here'));return}
 WOOD-=FIRECOST;const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 for(let i=0;i<4;i++){const l=cyl(.09,.11,1.1,0x5a3a1e,0,.14,0,g);l.rotation.z=Math.PI/2-.35;l.rotation.y=i*Math.PI/2;l.position.set(Math.sin(i*Math.PI/2)*.25,.18,Math.cos(i*Math.PI/2)*.25)}
 for(let i=0;i<7;i++){const a=i/7*6.283;const r=bx(.22,.16,.2,0x6d6a64,Math.sin(a)*.62,.08,Math.cos(a)*.62,g);r.rotation.y=a}
 const glow=new THREE.Sprite(FLOGM);glow.position.y=.7;glow.scale.setScalar(1.6);g.add(glow);
 FIRES.push({x,z,g,glow,t:25,pf:0,cr:0,n:0});SND.chop();toast(tl('🔥 ولّعت النار · الأعداء القريبين رح يجوا يتفقّدوها','🔥 Fire lit · nearby enemies will come to check it out'));if(navigator.vibrate)buzz(30);hud()}
function fireClear(){for(const f of FIRES)scene.remove(f.g);FIRES=[];if(CHOP)axeHand(false);CHOP=null;WOOD=0;for(const t of CHOPPED){t.fall=0;t.g.rotation.z=0;t.g.visible=true;if(!cov.includes(t.c))cov.push(t.c)}CHOPPED=[];sty('chopB','display','none');sty('fireB','display','none')}
function fireTick(dt){const play=state==='play';
 /* القطع: تلات ضربات بالفاس، وإذا تحرّكت أو انصبت بينقطع */
 if(CHOP){const c=CHOP;if(!play||Math.hypot(P.position.x-c.p0.x,P.position.z-c.p0.z)>1.3||hp<c.hp0-.5){CHOP=null;axeHand(false);if(play)toast(tl('🪓 انقطع القطع','🪓 Chopping interrupted'))}
  else{c.tm+=dt;P.rotation.y=Math.atan2(c.t.x-P.position.x,c.t.z-P.position.z);
   /* ضربة الفاس: الإيدين بيرتفعوا وبينزلوا عالجذع، والصوت والشظايا لحظة الضربة */
   const ph=(c.tm%.55)/.55;P.userData.arms.rotation.x=ph<.55?-1.25*Math.sin(ph/.55*Math.PI/2):-1.25*Math.cos((ph-.55)/.45*Math.PI/2)*(1-(ph-.55)/.45*.15);
   if(c.tm>=c.k*.55+.42){c.k++;SND.chop();spark(c.t.x,1.1,c.t.z,0xc9a06a,7,2.5,.4);if(navigator.vibrate)buzz(12)}
   if(c.tm>=1.6){const t=c.t;t.fall=1;t.ft=0;CHOPPED.push(t);CHOP=null;axeHand(false);WOOD++;SND.fall();toast('🪵 +1 '+tl('حطب','wood')+' ('+WOOD+'/'+WOODMAX+')'+(WOOD>=FIRECOST?' · '+tl('فيك تولّع نار 🔥','you can light a fire 🔥'):''))}}}
 for(const t of CHOPPED)if(t.fall===1){t.ft+=dt;t.g.rotation.z=Math.min(1,t.ft*t.ft*.9)*1.5;if(t.ft>1.3){t.fall=2;t.g.visible=false;const i=cov.indexOf(t.c);if(i>=0)cov.splice(i,1);spark(t.x,.3,t.z,0x6a5a3a,14,3,.7)}}
 for(let i=FIRES.length-1;i>=0;i--){const f=FIRES[i];f.t-=dt;
  if(f.t<=0){f.glow.scale.multiplyScalar(Math.max(0,1-dt*1.5));if(f.t<-2.5){scene.remove(f.g);FIRES.splice(i,1)}continue}
  f.glow.scale.setScalar(1.5+Math.sin(AIT*17+i)*.15+Math.random()*.15);f.pf-=dt;if(f.pf<=0){f.pf=.13;puff(f.x+rnd(-.2,.2),.45,f.z+rnd(-.2,.2),.55)}
  f.cr-=dt;if(f.cr<=0){f.cr=rnd(.12,.35);const v=near(f);if(v>.05)noise(.04,.09*v,rnd(1800,3200),'bandpass')}}
 /* الأزرار */
 const veh=CAR&&CAR.on||horseOn()||heliOn()||jetOn()||tankOn()||boatOn(),t=play&&!veh?nearTree():null,mapOn=$('mapB').style.display==='block';
 sty('chopB','display',t&&!mapOn&&(WOOD<WOODMAX||CHOP)?'block':'none');if(t)txt('chopB','🪓 '+tl('اقطع','Chop'));
 const canF=play&&!veh&&WOOD>=FIRECOST&&!CHOP;sty('fireB','display',canF?'block':'none');if(canF)txt('fireB','🔥 '+tl('ولّع نار','Light fire')+' (🪵'+WOOD+')');
 if(play&&!veh&&t&&!FIREHINT&&!WOOD){FIREHINT=1;if(tipOK('FIREHINT'))toast(tl('🪓 فيك تقطع الشجر لتجمع حطب، وتولّع نار تلهي فيها الأعداء','🪓 Chop trees for wood, then light a fire to distract enemies'))}
 if(play&&K.g&&t&&!CHOP)startChop();if(play&&K.h&&canF){K.h=false;lightFire()}
 /* المهمة الجانبية */
 if(fireSide(mission)&&!HOUSE){const n=Math.min(3,MS.lured||0);if(!MS.side&&n>=3){MS.side=1;const g=20+mission*2;gold+=g;SND.gem();hud();toast(tl('✅ المهمة الجانبية: لهّيت 3 أعداء بالنار · +'+g+' ذهب','✅ Side mission: 3 enemies distracted by fire · +'+g+' gold'))}
  txt('side',play?(MS.side?'✅ ':'🔥 ')+tl('جانبية: اقطع حطب وولّع نار، ولهّي 3 أعداء','Side: chop wood, light a fire, distract 3 enemies')+' · '+n+'/3':'')}}

/* ===== لوحة المراحل: نجومك بكل مرحلة، وفيك ترجع تلعب أي مرحلة مفتوحة ===== */
const THI={forest:'🌲',coast:'🏖️',mountain:'⛰️',city:'🏙️',colony:'🏜️',moon:'🌕',tower:'🏢'};
const CHN={1:['العمليات الأولى','First Operations'],2:['فرقة الحيوانات','The Beast Squad']};
function openLevels(){const b=$('lmb');let h='<div class="lhint">🎁 '+tl('⭐⭐⭐ بكل مراحل الجبهة = بتنفتحلك 5 مراحل لقدّام','⭐⭐⭐ on every level of a chapter = 5 more levels unlocked')+'</div>',tot=0;
 for(let c=1;c<=10;c++){let got=0,row='';
  for(let m=(c-1)*10+1;m<=c*10;m++){const st=STARS[m]||0,L=LV[m-1],open=m<=TOP,boss=m%10===0||(L.boss&&!L.gen&&m<=20&&m>=5&&m%5===0);got+=st;
   row+='<button class="lt'+(open?'':' lock')+(m===CUR?' cur':'')+(boss?' boss':'')+(st===3?' full':'')+'" data-m="'+m+'"'+(open?'':' disabled')+'><i>'+(open?THI[L.tower?'tower':themeOf(m)]||'':'🔒')+'</i>'+m+'<span class="ls">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</span>'+(open&&lvLocked(m)?'<b class="lad">🎬</b>':'')+'</button>'}
  tot+=got;const nm=CHN[c]||CHAP[c];h+='<div class="lch"><span>'+tl('الجبهة ','Chapter ')+c+' · '+tl(nm[0],nm[1])+'</span><small>★ '+got+'/30 '+(CB.includes(c)?'· 🔓+5 ✅':'· 🎁 +5')+'</small></div><div class="lgr">'+row+'</div>'}
 b.innerHTML=h;$('lmh').querySelector('h2').textContent=tl('⭐ المراحل','⭐ Levels');$('lmh').querySelector('.tot').textContent='★ '+tot+'/300';
 $('lmap').classList.add('open');const cur=b.querySelector('.lt.cur')||b.querySelector('.lt:not(.lock):last-of-type');if(cur)b.scrollTop=Math.max(0,cur.offsetTop-b.clientHeight/2)}
function closeLevels(){$('lmap').classList.remove('open')}

/* ===== تنويع المراحل المولّدة (21–99): ترتيب ساحة المعركة، أماكن المخازن، والطقس. كله ثابت لكل مرحلة (بذرة من رقمها) ===== */
const srand=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const genOn=()=>{const L=lvl();return !!L.gen&&mission<100&&!isTower()&&!isTrain()&&!L.naval};
let LAYOUT=null,WX=null;
const WXS={
 dusk:{n:['🌅 غروب','🌅 Sunset'],sky:0xe9a47a,hemi:0xffc9a2,hk:.95,sunC:0xffa866,sk:.85,fog:[60,150]},
 fog:{n:['🌫️ ضباب كثيف','🌫️ Thick fog'],sky:0xb9c0c6,hk:1.05,sk:.45,fog:[18,85]},
 night:{n:['🌙 ليل','🌙 Night'],sky:0x24334f,hemi:0xa8bdea,gnd:0x262f45,hk:.66,sunC:0xb8ccff,sk:.5,fog:[40,125]},
 storm:{n:['⛈️ عاصفة','⛈️ Storm'],sky:0x5d6670,hemi:0xaab4c0,hk:.8,sk:.35,fog:[25,100]}};
/* ===== الطقس بيغيّر اللعب =====
   🌙 ليل: ضو فلاش مع المقاتل، والعدو ما بيشوفك إلا من 11 متر (بس بيسمع الطخ). صوت صراصير
   🌫️ ضباب: العدو بيشوفك من 14 متر · ⛈️ عاصفة: مطر وبرق ورعد، وصوت المطر بيغطّي على طخّك (بيسمعوه من 16 متر بدل 28) */
const SEER=()=>WX==='night'?11:WX==='fog'?14:WX==='storm'?16:20,HEARR=()=>WX==='storm'?16:28;
/* ضو الفلاش: بقعة ضو عالأرض قدّام المقاتل (أخف من ضو حقيقي عالموبايل) */
const TORCH=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex(128,(c,s)=>{const g=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(.45,'rgba(255,230,180,.55)');g.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=g;c.fillRect(0,0,s,s)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
TORCH.rotation.x=-Math.PI/2;TORCH.renderOrder=3;TORCH.visible=false;scene.add(TORCH);
let RAINM=null,WXS_=null,BOLT=8,BOLTF=0;
function wxSnd(k){if(!AC||!master)return;const want=k&&SFX[k]?k:null;if(WXS_&&WXS_.k===want)return;if(WXS_){const o=WXS_;o.g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{try{o.s.stop()}catch(e){}},1500);WXS_=null}
 if(!want)return;const s_=AC.createBufferSource(),g=AC.createGain();s_.buffer=SFX[want];s_.loop=true;g.gain.value=0;g.gain.setTargetAtTime(want==='rain'?.55:.4,AC.currentTime,.6);s_.connect(g);g.connect(master);s_.start();WXS_={k:want,s:s_,g}}
function wxTick(dt){fxTick(dt);const live=state!=='menu'&&!!WX,night=live&&WX==='night',storm=live&&WX==='storm';
 /* الفلاش: لقدّام المقاتل، أو لقدّام الحصان/السيارة */
 TORCH.visible=night&&P.visible;if(night){const p=P.position,a=P.rotation.y;TORCH.position.set(p.x+Math.sin(a)*5.2,(p.y>.3?p.y:0)+.06,p.z+Math.cos(a)*5.2);TORCH.rotation.z=a;TORCH.scale.set(6.5,11,1)}
 if(state==='play'&&live&&!wxTick.h){wxTick.h=1;const k='mk_wxh_'+WX;if(!localStorage.getItem(k)&&(night||storm||WX==='fog')){localStorage.setItem(k,'1');toast(night?tl('🌙 ليل: العدو ما بيشوفك إلا من قريب. استغل العتمة وطخ بحذر، الطخ بيفضحك','🌙 Night: enemies only see you up close. Use the dark, but gunfire gives you away'):storm?tl('⛈️ عاصفة: صوت المطر بيغطّي على طخّك','⛈️ Storm: the rain covers the sound of your shots'):tl('🌫️ ضباب: العدو ما بيشوفك من بعيد','🌫️ Fog: enemies cannot see you from far away'),5000)}}
 if(state!=='play')wxTick.h=0;
 wxSnd(live&&(state==='play'||state==='hunt'||state==='fall'||state==='drop')?(storm?'rain':night?'night':null):null);
 if(window.FORG)FORG.gain.value=(THEMES[curTh]||{}).amb*(night||storm?.25:1);
 /* المطر: خطوط نازلة حوالين الكاميرا */
 if(storm&&!RAINM){const N=QM==='low'?350:700,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=rnd(-25,25),y=rnd(0,22),z=rnd(-25,25);pos.set([x,y,z,x+.05,y-.7,z],i*6)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));RAINM=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaab8c8,transparent:true,opacity:.55,depthWrite:false}));RAINM.frustumCulled=false;scene.add(RAINM)}
 if(RAINM){RAINM.visible=storm;if(storm){const a=RAINM.geometry.attributes.position,v=a.array,c=cam.position;for(let i=0;i<v.length;i+=6){v[i+1]-=dt*24;v[i+4]-=dt*24;if(v[i+4]<0){const x=c.x+rnd(-25,25),z=c.z+rnd(-25,25),y=rnd(14,24);v[i]=x;v[i+1]=y;v[i+2]=z;v[i+3]=x+.05;v[i+4]=y-.7;v[i+5]=z}}a.needsUpdate=true}}
 /* البرق: ومضة بيضا، والرعد بعدها بشوي */
 if(storm){BOLT-=dt;if(BOLT<=0){BOLT=rnd(9,20);BOLTF=.22;setTimeout(()=>play('thunder',.7,rnd(.85,1.1)),rnd(300,1400))}}
 if(BOLTF>0){BOLTF-=dt;const k=BOLTF>.15||(BOLTF<.09&&BOLTF>.04)?1:0;hemi.intensity=THEMES[curTh].hemi[2]*WXS.storm.hk*(1+k*1.6)}}
function pickWX(){if(!genOn())return null;const r=srand(mission*7717)(),c=chapOf(mission);
 if(c===9)return r<.7?'storm':'fog';if(curTh==='moon')return null;
 return r<.4?null:r<.58?'dusk':r<.74?'fog':r<.9?'night':'storm'}
function layoutClear(){if(!LAYOUT)return;scene.remove(LAYOUT.g);for(const o of LAYOUT.cv){const i=cov.indexOf(o);if(i>=0)cov.splice(i,1)}LAYOUT=null}
function buildLayout(){layoutClear();if(!genOn())return;const R_=srand(mission*104729),r=(a,b)=>a+R_()*(b-a),g=new THREE.Group();scene.add(g);const cv=[];LAYOUT={g,cv};
 const add=o=>{cov.push(o);cv.push(o)},city=curTh==='city'||curTh==='colony';
 const ok=(x,z,rad)=>free(x,z,rad)&&!seaAt({x,z})&&!(curTh==='coast'&&(x>46||z>46))&&!(Math.abs(x)<4.5&&z>GZ)&&camps.every(c=>Math.hypot(c.x-x,c.z-z)>9)&&cv.every(o=>Math.hypot(o.x-x,o.z-z)>rad+2.5);
 const bagLine=(x,z,L,vert)=>{for(let row=0;row<3;row++){const n=Math.max(2,Math.floor(L/.85)-(row%2));for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.85;const m=mesh(bagG,row%2?0xa8946a:0x998660,x+(vert?0:o),.2+row*.3,z+(vert?o:0),g);m.scale.set(1,.38,.7);if(vert)m.rotation.y=Math.PI/2}}
  add({x,z,hx:vert?.4:L/2,hz:vert?L/2:.4,low:true})};
 const barrier=(x,z,n,vert)=>{for(let i=0;i<n;i++){const o=(i-(n-1)/2)*1.45,px=x+(vert?0:o),pz=z+(vert?o:0);bx(vert?.5:1.35,.85,vert?1.35:.5,M_conc,px,.42,pz,g);bx(vert?.3:1.3,.12,vert?1.3:.3,0xc9a227,px,.78,pz,g)}
  add({x,z,hx:vert?.3:n*.72,hz:vert?n*.72:.3,low:true})};
 const crates=(x,z)=>{const k=R_()<.5;bx(1.5,1.5,1.5,M_wood,x,.75,z,g);if(k){bx(1.5,1.5,1.5,M_wood,x+1.55,.75,z,g);bx(1,1,1,M_wood,x+.8,2,z,g).rotation.y=.4}else bx(1,1,1,M_wood,x+.1,2,z,g).rotation.y=.6;add({x:x+(k?.78:0),z,hx:k?1.55:.78,hz:.78,low:false})};
 const box=(x,z,vert)=>{const c=[0x3d6b8a,0x8a3d32,0x4f6b3a,0x9a7a34][Math.floor(R_()*4)];const m=bx(5.4,2.5,2.2,c,x,1.25,z,g);if(vert)m.rotation.y=Math.PI/2;add({x,z,hx:vert?1.15:2.7,hz:vert?2.7:1.15,low:false})};
 const n=7+Math.floor(R_()*4)+Math.min(4,Math.floor((mission-20)/20));let placed=0;
 for(let t=0;t<220&&placed<n;t++){const side=R_(),x=side<.75?r(-44,44):(R_()<.5?-1:1)*r(19,44),z=side<.75?r(-10,44):r(-44,-12),v=R_()<.5,k=R_();
  if(k<.3){if(!ok(x,z,2.6))continue;bagLine(x,z,r(3,4.6),v)}
  else if(k<.45){if(!ok(x,z,3.2))continue;const d=1.6;bagLine(x,z-d,3.4,false);bagLine(x-d,z+.1,2.4,true);bagLine(x+d,z+.1,2.4,true)}
  else if(k<.68){if(!ok(x,z,3))continue;barrier(x,z,2+Math.floor(R_()*3),v)}
  else if(k<.86||!city){if(!ok(x,z,2.4))continue;crates(x,z)}
  else{if(!ok(x,z,3.6))continue;box(x,z,v)}
  placed++}
 g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}})}
function campSpots(L){const base=L.far?[[-62,-40],[60,-44],[-64,32],[62,36]]:CAMP_SPOTS;if(!genOn())return base;
 const R_=srand(mission*31337),flip=R_()<.5,sw=R_()<.5;let sp=base.map(([x,z])=>[flip?-x:x,z]);if(sw)sp=[sp[2],sp[3],sp[0],sp[1]];
 const nat=new Set([...trees.map(t=>t.c),...rocks.map(r=>r.c)]),clear=(x,z)=>!seaAt({x,z})&&!cov.some(o=>!nat.has(o)&&inside(o,x,z,5));
 return sp.every(q=>clear(q[0],q[1]))?sp:base}

/* ===== التعليم: بيشتغل أول مرة بالمرحلة 1 (أو من زر 🎓). كل خطوة بتختفي لحالها لما تعملها ===== */
let TU={on:false};
const TSTEPS=[
 {ph:0,el:'jump',t:['اضغط «إنزال» لتقفز من الطيارة','Tap “Jump” to jump out of the plane'],done:()=>state!=='drop'||jumped},
 {ph:1,el:'jump',t:['افتح المظلة! اضغط هون قبل ما توصل للأرض','Open your parachute! Tap here before you hit the ground'],done:()=>state!=='fall'},
 {ph:2,el:'joy',dk:['تحرّك بـ W A S D أو الأسهم','Move with W A S D or the arrow keys'],t:['حرّك المقاتل: حط إصبعك هون واسحب','Move: put your thumb here and drag'],start:()=>TU.p0={x:P.position.x,z:P.position.z},done:()=>Math.hypot(P.position.x-TU.p0.x,P.position.z-TU.p0.z)>4},
 {ph:2,el:'fire',dk:['كبسة يسار عالعدو لتطخ عليه (أو Space لأقرب عدو)','Left-click an enemy to shoot it (or Space for the nearest one)'],t:['اضغط مطوّل لتطخ · التصويب أوتوماتيكي عأقرب عدو','Hold to shoot · aiming is automatic'],when:()=>en.some(e=>e.hp>0&&dd(e.g.position,P.position)<22),start:()=>{TU.k0=KILLS;TU.ft=0},done:()=>KILLS>TU.k0||TU.ft>1.5}, /* بتخلص بقتلة أو بثانية ونص طخ (كانت تعلق إذا ما في عدو بالمدى) */
 {ph:2,el:'stance',dk:['C جلوس · Z انبطاح: بيصعّبوا عالعدو يصيبك','C to crouch · Z to go prone: harder for enemies to hit you'],t:['جلوس وانبطاح: بيصعّبوا عالعدو يصيبك · وخلّيك ورا أكياس الرمل لتتخبّى','Crouch or go prone to be harder to hit · stay behind sandbags for cover'],start:()=>TU.s0=P.userData.st||0,done:()=>(P.userData.st||0)!==TU.s0,dur:7},
 {ph:2,el:()=>$('gbomb').style.display==='block'?'gbomb':'lure',t:['باب القاعدة: قرّب لعندو لتفجّره 💣، أو من هون شغّل الطُّعم 📻 لتلهي الحراس','The base gate: walk up to it to blow it 💣, or use the lure 📻 from here to distract the guards'],when:()=>$('breach').style.display==='flex',done:()=>gate.open||!!breach},
 {ph:3,el:'tools',t:['اقرا التلميح فوق (كبسة عليه بتفتحه كامل)، واختار الأداة المناسبة من هون','Read the clue at the top (tap it to open it fully), then pick the right tool here'],dur:7},
 {ph:3,el:'fire',dk:['كبسة يسار أو Space لتستعمل الأداة بمكانك','Left-click or Space to use the tool where you stand'],t:['استعمل الأداة بهالزر بالمكان اللي بتشك فيه','Use the tool with this button where you think the gem is'],dur:6}];
function tutStart(){TU={on:true,i:0,st:0,t:0}}
function tutEnd(skip){TU.on=false;try{localStorage.setItem('mk_tut','1')}catch(e){}sty('tring','display','none');sty('tbub','display','none');if(!skip)toast(tl('🎓 خلص التعليم · بالتوفيق يا بطل!','🎓 Training complete · good luck, soldier!'))}
function tutTick(dt){if(!TU.on)return;const ring=$('tring'),bub=$('tbub');
 const ph=state==='drop'?(jumped?1:0):state==='fall'?1:state==='play'?2:state==='brief'||state==='hunt'?3:-1,off=()=>{ring.style.display=bub.style.display='none'};
 let s=TSTEPS[TU.i];if(!s)return tutEnd();
 if(ph>s.ph){TU.i++;TU.st=0;return}
 if(ph<s.ph||$('ov').style.display==='flex'||(!TU.st&&s.when&&!s.when()))return off();
 if(!TU.st){TU.st=1;TU.t=0;if(s.start)s.start()}TU.t+=dt;if(fb)TU.ft=(TU.ft||0)+dt;
 /* إذا خطوة لاحقة بنفس المرحلة صار وقتها (مثلاً وصلت لباب القاعدة) والخطوة الحالية طوّلت، منروح عليها لحتى ما تفوت */
 if(TU.t>6)for(let k=TU.i+1;k<TSTEPS.length&&TSTEPS[k].ph===s.ph;k++)if(TSTEPS[k].when&&TSTEPS[k].when()){TU.i=k;TU.st=0;return off()}
 if((s.done&&s.done())||(s.dur&&TU.t>s.dur)){TU.i++;TU.st=0;SND.beep(1200);return off()}
 const el=$(typeof s.el==='function'?s.el():s.el);if(!el)return off();let r=el.getBoundingClientRect();const tx=DESK&&s.dk?s.dk:s.t;
 if(r.width<2){if(!(DESK&&s.dk))return off();ring.style.display='none';r={left:innerWidth/2,width:0,top:innerHeight-40,bottom:innerHeight-40}}else{
 ring.style.display='block';ring.style.left=(r.left-8)+'px';ring.style.top=(r.top-8)+'px';ring.style.width=(r.width+16-6)+'px';ring.style.height=(r.height+16-6)+'px'}
 if(bub.style.display!=='block'||bub._i!==TU.i){bub._i=TU.i;bub.querySelector('b').textContent=tl('تعليم','TRAINING')+' · '+(TU.i+1)+'/'+TSTEPS.length;bub.querySelector('span').textContent=tl(tx[0],tx[1]);$('tskip').textContent=tl('تخطّي التعليم','Skip training');bub.style.display='block'}
 const bw=bub.offsetWidth,bh=bub.offsetHeight,cx=Math.min(innerWidth-bw/2-8,Math.max(bw/2+8,r.left+r.width/2)),above=r.top-bh-20>60;
 bub.style.left=(cx-bw/2)+'px';bub.style.top=(above?r.top-bh-20:Math.min(innerHeight-bh-8,r.bottom+20))+'px'}

/* اهتزاز التلفون (أندرويد؛ الآيفون ما بيدعمه بالمتصفح). بينطفى من ⚙️ */
function buzz(p){if(!VIB||muted||!navigator.vibrate)return;try{navigator.vibrate(p)}catch(e){}}
/* وميض أبيض عالعدو لما ينصاب: بنبدّل مواده لحظة بنسخة بيضا مشتركة */
const FLM=new WeakMap();
function flashMat(t){if(Array.isArray(t))return t.map(flashMat);let m=FLM.get(t);if(!m){m=t.clone();if(m.color)m.color.setHex(0xffffff);if(m.emissive)m.emissive.setHex(0xaaaaaa);if(m.map&&m.emissive)m.emissiveMap=m.map;FLM.set(t,m)}return m}
/* ===== إحساس الضرب: العدو بيرتد لورا، جسمه بيميل، صوت ضربة، ولما يموت دم أكتر وهزّة خفيفة ===== */
/* صريخ الأعداء لبعض (هونيك! تخبّوا! انتبهوا جاي! قنبلة اركضوا!): صوت واحد بالمرة، وكل جملة ما بتتكرر قبل 8 ثواني */

/* ===== مركز القيادة: مكالمة لاسلكي ببداية كل مرحلة (قطع صوت بتتركّب حسب المرحلة) ===== */
const HQ={id:0,src:null,buf:{},mk:null,mkT:0,arrow:false,busy:false};
function hqLoad(n){const k=/^r_/.test(n)?n:(LANG==='en'?'en_':'ar_')+n;if(HQ.buf[k])return Promise.resolve(HQ.buf[k]);if(!AC)return Promise.resolve(null);
 return fetch('sfx/hq/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).then(b=>HQ.buf[k]=b).catch(()=>null)}
/* الخطة حسب نوع المرحلة وهدفها */
function hqKind(m){const L=lvl(m),g=goal(m).t||'';
 if(L.op)return L.op;if(L.queen)return'queen';if(L.cboss)return'cboss';if(L.train)return'train';if(L.tower)return'roof';if(L.naval||/غرّق|Sink/i.test(g))return'naval';
 if(/ادعس|run over/i.test(g))return'truck';if(/هليكوبتر|helicopter/i.test(g))return'heli';if(/الأبراج|tower/i.test(g))return'towers';if(/مخازن|مخزن|depot/i.test(g))return'depots';
 if(/يكتشفوك|spot/i.test(g))return'stealth';if(/من أبعد|from over/i.test(g))return'snipe';if(/الزعيم|boss/i.test(g))return'boss';if(/دقايق|minute/i.test(g))return'time';
 if(/^(اقتل|Kill)/i.test(g))return/🎯/.test(g)?'kills':'weapon';return'base'}
/* صورة القائد: مرسومة مرة وحدة من موديل المقاتل (ely) مع بيريه */
function hqPortrait(){return 'sfx/hq/cmd.jpg'}
function hqCard(on,rows){const c=$('hq');if(!on){c.classList.remove('on','talk');HQ.arrow=false;return}const im=hqPortrait();
 c.innerHTML='<div class="pf" style="'+(im?'background-image:url('+im+')':'')+'">'+(im?'':'<span style="font-size:30px;line-height:56px;display:block;text-align:center">🎖️</span>')+'</div><div><div class="nm">📻 '+tl('القيادة','COMMAND')+' <span class="wv"><i></i><i></i><i></i><i></i></span></div>'+(rows?'<div class="rw">'+rows+'</div>':'')+'</div>';
 c.classList.add('on')}
function hqStop(){HQ.id++;HQ.busy=false;if(HQ.src){try{HQ.src.onended=null;HQ.src.stop()}catch(e){}HQ.src=null}hqCard(false)}
/* تشغيل القطع ورا بعض: طقّة لاسلكي، الكلام، طقّة الإغلاق */
function hqSeq(list,rows,brief){const id=++HQ.id;HQ.busy=!!brief;if(rows!==null)hqCard(true,rows);
 Promise.all(['r_on',...list,'r_off'].map(hqLoad)).then(bs=>{if(id!==HQ.id)return;const fin=()=>{if(id!==HQ.id)return;HQ.busy=false;HQ.src=null;setTimeout(()=>{if(id===HQ.id)hqCard(false)},900)};
  if(!AC||bs.slice(1,-1).every(b=>!b)){setTimeout(fin,brief?6500:2500);return}
  const step=i=>{if(id!==HQ.id)return;if(i>=bs.length)return fin();const b=bs[i];if(!b)return step(i+1);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=i&&i<bs.length-1?1.05:.5;s.connect(g);g.connect(master);
   const v=i>0&&i<bs.length-1;$('hq').classList.toggle('talk',v);s.onended=()=>setTimeout(()=>step(i+1),v?90:30);HQ.src=s;s.start()};step(0)})}
function hqBrief(){if(typeof TU!=='undefined'&&TU.on)return;const m=mission,L=lvl(m),k=hqKind(m),rep=(STARS[m]||0)>0,n=en.filter(e=>e.hp>0).length;
 const th=[];if(L.boss&&k!=='boss'&&k!=='cboss'&&k!=='queen')th.push('c_boss');if(L.ehel&&k!=='heli'&&k!=='cboss')th.push('c_heli');if(L.mines)th.push('c_mines');else if(L.tur)th.push('c_tur');if(L.camps&&k!=='depots'&&k!=='towers'&&th.length<2)th.push('c_camps');if(L.veh&&th.length<2&&k!=='truck')th.push('c_veh');
 const fort=!isTower()&&!isTrain()&&!L.naval&&base,list=rep?['p_'+k,'c_out2']:[Math.random()<.5?'c_in1':'c_in2',n<=9?'c_n1':n<=16?'c_n2':'c_n3',...th.slice(0,1),'p_'+k,'c_out2'];
 HQ.arrow=!!fort;const rows='<b>👥 '+n+'</b>'+(fort?'<b><span class="ar" id="hqa">⬆</span> <span id="hqd"></span></b>':'')+'<b>🎯 '+goal(m).t+'</b>';
 hqSeq(list,rows,true);hqMark()}
/* كلمة قصيرة من القيادة بنص المرحلة (ما بتقاطع البريفينغ) */
function hqSay(n,card){if(HQ.busy||state==='menu')return;hqSeq([n],card===false?null:'',false)}
/* إشارة حمرا فوق مركز العدو: عمود ضو ودايرة عالأرض، بتختفي لحالها */
function hqMark(){if(HQ.mk){scene.remove(HQ.mk);HQ.mk=null}if(!base||isTower()||isTrain()||lvl().naval)return;const g=new THREE.Group(),mt=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,70,14,1,true),mt(0xff3b2f));beam.position.y=35;g.add(beam);
 const ring=new THREE.Mesh(new THREE.RingGeometry(6.4,7.2,48),mt(0xff3b2f));ring.rotation.x=-Math.PI/2;ring.position.y=.2;g.add(ring);
 g.position.set(base.position.x,0,base.position.z);scene.add(g);HQ.mk=g;HQ.mkT=24}
function hqTick(dt){{const c=$('hq');if(c.classList.contains('on')){/* بين الجويستيك وأزرار اليمين، واللمس بيمرق من خلالها */
  const jr=$('joy').getBoundingClientRect(),H=innerHeight,W=innerWidth;let L=jr.width?jr.right+8:8,Rt=W-8;
  for(const b of document.querySelectorAll('button,#fire,#jump,.btn')){if(b===c||c.contains(b))continue;const r=b.getBoundingClientRect();if(!r.width||r.bottom<H-170||r.top>H||getComputedStyle(b).visibility==='hidden')continue;const cx=(r.left+r.right)/2;if(cx>W/2&&r.left-8<Rt)Rt=r.left-8;else if(cx<=W/2&&r.right+8>L&&r.right<W/2)L=r.right+8}
  const w=Rt-L;if(w>=200){c.classList.add('fit');c.style.left=(L+w/2)+'px';c.style.maxWidth=Math.min(w,420)+'px';c.style.bottom='calc(env(safe-area-inset-bottom,0px) + 8px)'}
  else{c.classList.add('fit');c.style.left='50%';c.style.maxWidth=Math.min(W-16,420)+'px';c.style.bottom=Math.max(150,H-Math.min(jr.top||H,H-150)+8)+'px'}
  /* إذا لسا فوق أي زر ظاهر (متل زر الإنزال والمظلّة بالطول): منطلّعها فوقه */
  for(let it=0;it<4;it++){const cr=c.getBoundingClientRect();let top=null;for(const b of document.querySelectorAll('button,#fire,#jump,.btn,#joy')){if(b===c||c.contains(b))continue;const r=b.getBoundingClientRect();if(!r.width||r.top>H||getComputedStyle(b).visibility==='hidden'||getComputedStyle(b).display==='none')continue;
    if(r.right>cr.left+4&&r.left<cr.right-4&&r.bottom>cr.top+4&&r.top<cr.bottom-4)top=top==null?r.top:Math.min(top,r.top)}
   if(top==null)break;c.style.left='50%';c.style.maxWidth=Math.min(W-16,420)+'px';c.style.bottom=(H-top+8)+'px'}}}if(state==='menu'&&(HQ.src||HQ.busy))hqStop();if(HQ.mk){HQ.mkT-=dt;const a=Math.min(1,HQ.mkT/3)*(.22+.12*Math.sin(performance.now()/240));HQ.mk.children.forEach((o,i)=>o.material.opacity=Math.max(0,i?a*2:a));HQ.mk.children[1].scale.setScalar(1+.08*Math.sin(performance.now()/300));if(HQ.mkT<=0||state==='menu'){scene.remove(HQ.mk);HQ.mk=null}}
 if(HQ.arrow&&base){const a=$('hqa'),d=$('hqd');if(a){const p=P.position,dx=base.position.x-p.x,dz=base.position.z-p.z,s=Math.sin(camYaw),c=Math.cos(camYaw);a.style.transform='rotate('+Math.atan2(dx*c-dz*s,-dx*s-dz*c)+'rad)';d.textContent=Math.round(Math.hypot(dx,dz))+tl('م','m')}}
 if(state==='play'&&hp>0&&hp<MAXHP()*.3&&!MS.lowv){MS.lowv=1;hqSay('e_low')}}
const SHV={spot:['v_spot1','v_spot2'],cover:['v_cover1','v_cover2'],coming:['v_coming1','v_coming2'],down:['v_down'],run:['v_run']},SHOUTT={};let SHALL=-9;
function shout(k,p,v){const t=performance.now()/1000;if(state!=='play'||t-SHALL<(k==='run'||k==='down'?1.2:3.2)||t-(SHOUTT[k]||-99)<8)return false;const n=near(p);if(n<.12)return false;const a=SHV[k];let f=a[Math.random()*a.length|0];if(LANG==='en'&&SFX['e'+f.slice(1)])f='e'+f.slice(1);if(!SFX[f])return false;SHALL=t;SHOUTT[k]=t;play(f,(v||.95)*Math.max(.4,n),rnd(.96,1.04));return true}
let VOXT=0;function foeVox(k,p,v){if(AIT-VOXT<(k==='foe_hurt'?.45:1.6))return;const n=near(p);if(n<.08)return;VOXT=AIT;play(k,v*Math.max(.3,n),rnd(.86,1.14))}
function foeHit(e,b){play('impact',.42*Math.max(.3,near(e.g.position)),rnd(.9,1.12));if(e.hp<=0){const q=en.find(q=>q!==e&&q.hp>0&&dd(q.g.position,e.g.position)<18);if(q)setTimeout(()=>shout('down',q.g.position),450)}if(e.hp>0&&Math.random()<.6)foeVox('foe_hurt',e.g.position,.7);const u=e.g.userData;u.hitT=.2;
 if(e.boss||e.wc||e.courier||e.fly)return;const l=Math.hypot(b.vx,b.vz)||1,q=e.g.position;q.x+=b.vx/l*.16;q.z+=b.vz/l*.16;push(q,BODY);e.cd=Math.max(e.cd,.22);
 if(e.hp<=0){spark(q.x,1.2,q.z,0x7a1410,12,3.2,.55,1.3);spark(q.x,.3,q.z,0x9a8a70,6,2,.5,1.4);shakeT=Math.max(shakeT||0,.08)}}
function foeFlash(e,on){const so=e.g.userData.sol;if(!so||!!e.fon===on)return;e.fon=on;so.m.traverse(o=>{if(!o.isMesh)return;if(on){o.userData.m0=o.material;o.material=flashMat(o.material)}else if(o.userData.m0){o.material=o.userData.m0;o.userData.m0=null}})}
function flashTick(dt){for(const e of en)if(e.fl>0){e.fl-=dt;if(e.fl<=0)foeFlash(e,false)}}
/* شاشة سودا بتختفي بالتدريج عند بداية المرحلة */
function fadeIn(){const f=$('fade');if(!f)return;f.classList.add('on');void f.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove('on')))}

/* ===== إحساس الطخ ===== */
const FXL=[],FXV=new THREE.Vector3();let KICK=0,LHP=null,HURTA=0,HDI=0;
function dmgNum(x,y,z,txt,cls){const fx=$('fx');if(!fx)return;let d=FXL.find(o=>!o.on);if(!d){if(FXL.length>24)return;d={el:document.createElement('div')};fx.appendChild(d.el);FXL.push(d)}
 d.on=1;d.t=0;d.x=x+rnd(-.25,.25);d.y=y;d.z=z+rnd(-.25,.25);d.el.className='dn'+(cls?' '+cls:'');d.el.textContent=txt;d.el.style.display=''}
function hurtDir(vx,vz){const y=camYaw,fx_=-Math.sin(y),fz_=-Math.cos(y),rx=Math.cos(y),rz=-Math.sin(y),sx=-vx,sz=-vz,a=Math.atan2(sx*rx+sz*rz,sx*fx_+sz*fz_);
 const el=document.querySelectorAll('#fx .hd')[HDI++%3];if(!el)return;el.style.transform='rotate('+a+'rad)';el.style.transition='none';el.style.opacity=1;el._t=.9}
let OBJS='',OBJT=0;
/* لوحة المهمة بتصغر لحالها بعد كم ثانية لحتى ما تغطّي الشوفة، وبتكبر لما تتغيّر المهمة أو لما تكبس عليها */
/* شرط فتح المرحلة الجاية: بيضل ظاهر بلوحة المهمة مع العدّاد، لحتى ما يتفاجأ اللاعب بآخر المرحلة إنو لازم يعيدها */
let REQT=0;function reqTick(dt){const r=$('req');if(!r)return;if((REQT-=dt)>0)return;REQT=.4;
 const on=mission>=2&&(state==='play'||state==='hunt')&&!isTower()&&!isTrain()&&!TW&&TOP<=mission;let g=null;try{g=on&&goal(mission)}catch(e){}
 if(!g){r.classList.add('off');return}r.classList.remove('off');const [[ok,,h,w]]=reqRows(mission);r.classList.toggle('ok',ok);
 r.querySelector('.rt').textContent=(ok?'✅ ':'🔓 ')+tl('لتفتح المرحلة الجاية: ','To unlock the next level: ')+g.t;r.querySelector('.rn').textContent=w>1?Math.min(h,w)+'/'+w:(ok?'✓':'');r.dataset.i=ok?'✅':'🔓'}
function objTick(dt){reqTick(dt);const o=$('obj');if(!o)return;const sig=($('on').textContent+'|'+$('side').textContent+'|'+(($('req')||{}).className||'')).replace(/[\d٠-٩\/·.%]+/g,'');if(sig!==OBJS){OBJS=sig;OBJT=7}OBJT-=dt;o.classList.toggle('mini',OBJT<=0)}
function fxTick(dt){gunFxTick(dt);objTick(dt);const W_=innerWidth,H_=innerHeight,play=state!=='menu'&&state!=='over';if(state!=='play'){sty('chopB','display','none');sty('fireB','display','none')}
 for(const d of FXL){if(!d.on)continue;d.t+=dt;const k=d.t/.8;if(k>=1||!play){d.on=0;d.el.style.display='none';continue}
  FXV.set(d.x,d.y+k*1.1,d.z).project(cam);if(FXV.z>1){d.el.style.display='none';continue}d.el.style.display='';
  const sc=k<.15?1.5-k/.15*.5:1;d.el.style.transform='translate('+((FXV.x+1)/2*W_)+'px,'+((1-FXV.y)/2*H_)+'px) translate(-50%,-50%) scale('+sc+')';d.el.style.opacity=k<.6?1:1-(k-.6)/.4}
 if(LHP!=null&&hp<LHP-.5&&play){HURTA=Math.min(1,HURTA+.25+(LHP-hp)/MAXHP()*2);buzz(Math.min(120,30+(LHP-hp)*3|0))}LHP=hp;
 HURTA=Math.max(0,HURTA-dt*1.6);const low=play&&hp>0&&hp<MAXHP()*.3?.35+.25*Math.sin(performance.now()/180):0,v=$('hurtv');if(v)v.style.opacity=Math.max(HURTA,low).toFixed(2);
 for(const el of document.querySelectorAll('#fx .hd'))if(el._t>0){el._t-=dt;el.style.opacity=Math.max(0,Math.min(1,el._t/.5)).toFixed(2)}}
/* رجّة الشاشة وارتداد السلاح: بتنزاح الكاميرا شوي قبل الرسم وبترجع بعده */
const CSV=new THREE.Vector3(),CSQ=new THREE.Quaternion();
function camFx(dt){CSV.copy(cam.position);CSQ.copy(cam.quaternion);let on=false;
 if(shakeT>0){shakeT=Math.max(0,shakeT-dt);const a=Math.min(.6,shakeT)*.55;cam.position.x+=(Math.random()-.5)*a;cam.position.y+=(Math.random()-.5)*a;cam.position.z+=(Math.random()-.5)*a;on=true}
 if(KICK>0){KICK=Math.max(0,KICK-dt*KICK*14-dt*.2);cam.translateZ(KICK*(SCOPE?0:1));cam.rotateX(KICK*(SCOPE?.05:.025));on=true}return on}
function camFxEnd(){cam.position.copy(CSV);cam.quaternion.copy(CSQ)}

/* ===== الإخلاء اللايف (من المرحلة 22): مركبة بتجي تاخدك وبتوصّلك عالمقر الجديد بلا قطع ولا شاشة سودا =====
   هليكوبتر (الافتراضي)، شاحنة (كل تالت مرحلة)، أو قارب (من ساحل لساحل). المرحلة الجاية بتنبنى وإنت جوّا الغيم/الغبرة/الضباب */
let EV=null,EVF={a:0,to:0,c:'255,255,255'};
const evacOK=()=>mission>=22&&mission<LV.length&&!TW&&!isTower()&&!isTrain()&&!LV[mission].tower&&!LV[mission].train;
function evKind(){if(mission===99)return'ship';const nt=themeOf(mission+1);if(curTh==='coast'&&SEAM.boat)return'boat';if(mission%3===1&&curTh!=='moon'&&nt!=='moon'&&TRUCK&&evLane())return'truck';return'heli'}
/* ممر فاضي للشاحنة من طرف الخريطة الجنوبي لساحة الإنزال */
function evLane(){for(let i=0;i<23;i++){const x=(i%2?-1:1)*Math.ceil(i/2)*2;if(Array.from({length:23},(_,k)=>24+k*2).every(z=>!cov.some(o=>!o.low&&inside(o,x,z,2.2))))return{x,z:26}}return null}
const BOAT_SPOT=()=>{const z0=clamp(P.position.z,-20,40),ok=z=>!inShip(59,z,6)&&!(PIER&&z>PIER.z0-8&&z<PIER.z1+8)&&!cov.some(c=>!c.low&&inside(c,59.5,z,2.5));
 for(let i=0;i<24;i++){const z=clamp(z0+(i%2?-1:1)*Math.ceil(i/2)*4,-40,60);if(curTh==='coast'&&ok(z))return{x:59.5,z}}return{x:59.5,z:PIER?PIER.z0-12:30}}; /* مكان القارب: أقرب نقطة فاضية بالبحر */
function evSpot(){const p=P.position;for(let r=6;r<44;r+=2)for(let k=0;k<12;k++){const a=k*Math.PI/6,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  if(Math.abs(x)>44||Math.abs(z)>44||inFort({x,z})||Math.hypot(x,z+30)<12||(curTh==='coast'&&(x>50||z>50)))continue;if(!cov.some(o=>!o.low&&inside(o,x,z,4.2)))return{x,z}}return{x:0,z:14}}
function evSmoke(x,z){EXP.push({o:sprite(smokeTex,0,x+rnd(-.3,.3),.5,z+rnd(-.3,.3),new THREE.Color(.25,.95,.35)),k:'smoke',t:0,life:rnd(2.4,3.4),s0:.8,s1:rnd(3,4.5),vy:rnd(1.2,2.2),vx:rnd(-.4,.4),vz:rnd(-.4,.4),a:.8})}
/* ===== من المرحلة 99 للمرحلة 100: رحلة طويلة (حوالي دقيقة ونص): المركبة بتطلع من برج الانطلاق، بتمرق بين الغيم، بتودّع الأرض،
   بتمرق جنب محطة فضائية، بتلفّ بين كويكبات، بتمرق جنب الكواكب، وبتنزل عالقمر ===== */
/* صور الكواكب (space/) بتتحمّل بس بالمرحلة 99 */
let SPT=null;
function spaceLoad(){if(SPT)return;SPT={};const L=new THREE.TextureLoader();for(const n of ['earth','clouds','venus','neptune','mercury'])SPT[n]=L.load('space/'+n+'.jpg',t=>{if(n!=='clouds')t.encoding=THREE.sRGBEncoding});
 SPT.moon=L.load('space/moon.webp',t=>{t.encoding=THREE.sRGBEncoding});}
function shipModel(){const g=new THREE.Group(),Wm=new THREE.MeshPhongMaterial({color:0xe9edf2,shininess:60}),Dm=new THREE.MeshPhongMaterial({color:0x2a3140,shininess:40}),Gm=new THREE.MeshPhongMaterial({color:0xd8a531,shininess:80}),Rm=new THREE.MeshPhongMaterial({color:0xc8322a,shininess:50});
 const add=(ge,mt,x,y,z)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 add(new THREE.CylinderGeometry(1.1,1.35,6,24),Wm,0,4.2,0);add(new THREE.ConeGeometry(1.1,2.8,24),Wm,0,8.6,0);
 add(new THREE.CylinderGeometry(1.16,1.16,.45,24),Gm,0,6.4,0);add(new THREE.CylinderGeometry(1.39,1.39,.35,24),Rm,0,2.1,0);
 const win=add(new THREE.SphereGeometry(.45,16,10),new THREE.MeshPhongMaterial({color:0x5fc8ff,emissive:0x1a4a70,shininess:100}),0,7,1.02);win.scale.z=.45;
 for(let k=0;k<3;k++){const a=k*Math.PI*2/3,s=Math.sin(a),c=Math.cos(a);const f=add(new THREE.BoxGeometry(.2,2.8,1.7),Rm,s*1.55,1.4,c*1.55);f.rotation.y=a;
  const ft=add(new THREE.CylinderGeometry(.32,.4,.18,12),Dm,s*2.1,.09,c*2.1);ft.userData.k=1;
  add(new THREE.CylinderGeometry(.32,.5,.9,14),Dm,s*.55,.75,c*.55)}
 const fm=new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),fi=new THREE.MeshBasicMaterial({color:0xfff3c0,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 const fl=[];for(let k=0;k<3;k++){const a=k*Math.PI*2/3,o=new THREE.Group();o.position.set(Math.sin(a)*.55,.3,Math.cos(a)*.55);const c1=new THREE.Mesh(new THREE.ConeGeometry(.5,3.2,14,1,true),fm);c1.rotation.x=Math.PI;c1.position.y=-1.6;o.add(c1);
  const c2=new THREE.Mesh(new THREE.ConeGeometry(.26,1.8,10,1,true),fi);c2.rotation.x=Math.PI;c2.position.y=-.9;o.add(c2);o.visible=false;g.add(o);fl.push(o)}
 g.userData.fl=fl;return g}
function shipFlame(m,th){for(const o of m.userData.fl||[]){o.visible=th>.03;o.scale.set(.7+th*.4,(.4+th*1.2)*rnd(.82,1.18),.7+th*.4)}}
function shipSpot(){for(let r=0;r<30;r+=2)for(let k=0;k<12;k++){const a=k*Math.PI/6,x=Math.sin(a)*r,z=26+Math.cos(a)*r*.6;if(free(x,z,3)&&!cov.some(o=>inside(o,x,z,3)))return{x,z}}return{x:0,z:26}}
/* المشهد: غيم تحت 175 متر (بالليل غيم غامق ونجوم من الأول)، الأرض بغيمها، كواكب حقيقية، والقمر فوق */
function spaceBuild(E){const m=E.m,o=m.position,G=new THREE.Group();scene.add(G);spaceLoad();const nt=WX==='night',D={G,cl:[],nt,fog:[scene.fog.near,scene.fog.far],bg:scene.background.getHex()};
 const cm=new THREE.SpriteMaterial({map:smokeTex,color:nt?0x5a6478:0xffffff,transparent:true,opacity:nt?.7:.92,depthWrite:false,fog:false});
 for(let i=0;i<70;i++){const s=new THREE.Sprite(cm);const a=Math.random()*6.28,r=rnd(6,55);s.position.set(o.x+Math.sin(a)*r,rnd(45,175),o.z+Math.cos(a)*r);const k=rnd(18,38);s.scale.set(k,k*.6,1);G.add(s);D.cl.push(s)}
 const N=1800,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*2-1,a=Math.random()*6.28,r=Math.sqrt(1-u*u);pos[i*3]=r*Math.cos(a)*1400;pos[i*3+1]=u*1400;pos[i*3+2]=r*Math.sin(a)*1400}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));D.st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));G.add(D.st);
 const lt=new THREE.DirectionalLight(0xfff4e0,1.25);lt.position.set(o.x+800,o.y+900,o.z+600);lt.target.position.copy(o);G.add(lt,lt.target);G.add(new THREE.AmbientLight(0x30364a,.5));
 const pl=(r,t,col,x,y,z)=>{const p=new THREE.Mesh(new THREE.SphereGeometry(r,48,32),new THREE.MeshLambertMaterial({map:SPT[t]||null,color:SPT[t]?0xffffff:col,fog:false}));p.position.set(o.x+x,y,o.z+z);p.rotation.y=Math.random()*6;G.add(p);return p};
 /* الأرض بتبيّن عالجنب وانت طالع، وفوقها طبقة غيم بتلف */
 D.earth=pl(260,'earth',0x2f62b8,-560,420,-620);D.earth.rotation.z=.35;
 D.ecl=new THREE.Mesh(new THREE.SphereGeometry(233,48,32),new THREE.MeshLambertMaterial({color:0xffffff,alphaMap:SPT.clouds||null,transparent:true,opacity:SPT.clouds?1:0,depthWrite:false,fog:false}));D.earth.add(D.ecl);
 pl(60,'venus',0xd88a3a,-260,2700,-520);pl(40,'mercury',0x9a9590,300,3200,-380);
 const sat=pl(90,'neptune',0x3f6fd9,320,3900,-700);const ring=new THREE.Mesh(new THREE.RingGeometry(78,118,64),new THREE.MeshLambertMaterial({color:0xa9c3e8,side:THREE.DoubleSide,transparent:true,opacity:.45,fog:false}));ring.rotation.x=-Math.PI/2+.45;sat.add(ring);
 if(SPT.moon&&SPT.moon.image){D.moon=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,fog:false,depthWrite:false}));D.moon.scale.set(700,700,1);D.moon.position.set(o.x,5200,o.z-260);G.add(D.moon)}
 else D.moon=pl(350,'mercury',0xbfbfbf,0,5200,-260);
 /* محطة فضائية عالجنب (علو 900) */
 {const st=new THREE.Group(),mw=new THREE.MeshLambertMaterial({color:0xd9dde3,fog:false}),pn=new THREE.MeshLambertMaterial({color:0x1f3f8a,emissive:0x0a1430,fog:false});
  const b=new THREE.Mesh(new THREE.CylinderGeometry(3,3,26,16),mw);b.rotation.z=Math.PI/2;st.add(b);const tr=new THREE.Mesh(new THREE.BoxGeometry(70,1.2,1.2),mw);st.add(tr);
  for(const x of [-30,-18,18,30])for(const z of [-1,1]){const q=new THREE.Mesh(new THREE.BoxGeometry(10,.2,16),pn);q.position.set(x,0,z*9);st.add(q)}
  const rg=new THREE.Mesh(new THREE.TorusGeometry(12,1.4,8,32),mw);rg.rotation.y=Math.PI/2;st.add(rg);st.position.set(o.x-45,1060,o.z-210);st.scale.setScalar(2.4);st.rotation.set(.3,.6,.1);G.add(st);D.stn=st}
 /* حزام كويكبات (علو 1700–2400): صخور بتلف حوالين طريق المركبة */
 {const N=420,rk=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x8a7f72,fog:false}),N),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();D.ast=[];
  for(let i=0;i<N;i++){const big=i%23===0,a=Math.random()*6.283,r=big?rnd(35,90):rnd(8,60),s=big?rnd(9,14):rnd(1,4.5);D.ast.push({x:o.x+Math.sin(a)*r,y:rnd(1700,2400),z:o.z+Math.cos(a)*r,s,rx:rnd(0,6),ry:rnd(0,6),w:rnd(-.6,.6)})}
  D.rk=rk;rk.frustumCulled=false;rk.instanceMatrix.setUsage(THREE.DynamicDrawUsage);G.add(rk);D.m4=m4;D.q=q;D.e=e;D.ast.forEach((k,i)=>{m4.compose(new THREE.Vector3(k.x,k.y,k.z),q,new THREE.Vector3(k.s,k.s*.8,k.s));rk.setMatrixAt(i,m4)})}
 cam.far=9000;cam.updateProjectionMatrix();scene.fog.near=8000;scene.fog.far=9000;E.D=D;E.A=0;E.vz=0;E.msg=0}
/* أحداث الرحلة: رسائل، الكويكبات بتلف والمركبة بتتمايل بينهن، المحطة بتلف */
function twSpaceFx(E,D,m,dt){const A=E.A,ms=[[60,'🔥 انطلقنا! الوجهة: القمر 🌕','🔥 Liftoff! Destination: the Moon 🌕'],[380,'🌍 ودّع الأرض...','🌍 Say goodbye to Earth...'],[820,'🛰️ محطة فضائية قدّامنا!','🛰️ Space station ahead!'],
 [1600,'☄️ حزام كويكبات! المركبة عم تلفّ بيناتهن','☄️ Asteroid belt! The ship weaves between them'],[2550,'✨ مرقنا الكويكبات','✨ Through the asteroids'],[3300,'🪐 الكواكب حوالينا','🪐 Planets all around us'],[4300,'🌕 القمر قرّب... جهّز حالك للهبوط','🌕 The Moon is close... get ready to land']];
 if(E.msg<ms.length&&A>=ms[E.msg][0]){const q=ms[E.msg++];toast(tl(q[1],q[2]),3200);
  if(E.msg===3&&D.stn){/* المحطة بتطلع قدّام الكاميرا، عالجنب، لحتى تمرق المركبة جنبها */const dx=m.position.x-cam.position.x,dz=m.position.z-cam.position.z,l=Math.hypot(dx,dz)||1;D.stn.position.set(m.position.x+dx/l*260-dz/l*95,m.position.y+260,m.position.z+dz/l*260+dx/l*95)}}
 if(D.stn)D.stn.rotation.y+=dt*.05;
 const o=E.o,inB=A>1550&&A<2550,sw=inB?Math.sin(T*.9)*4+Math.sin(T*2.3)*1.2:0;m.position.x+=(o.x+sw-m.position.x)*Math.min(1,dt*2);m.rotation.z=inB?-Math.cos(T*.9)*.25:m.rotation.z*.95;
 if(D.rk&&A>1300&&A<2800){for(let i=0;i<D.ast.length;i++){const k=D.ast[i];k.rx+=k.w*dt;k.ry+=k.w*.7*dt;D.e.set(k.rx,k.ry,0);D.q.setFromEuler(D.e);D.m4.compose(_av.set(k.x,k.y,k.z),D.q,_as.set(k.s,k.s*.8,k.s));D.rk.setMatrixAt(i,D.m4)}D.rk.instanceMatrix.needsUpdate=true}}
const _av=new THREE.Vector3(),_as=new THREE.Vector3();
function spaceClear(E){const D=E.D;if(!D)return;scene.remove(D.G);scene.fog.near=D.fog[0];scene.fog.far=D.fog[1];scene.background.setHex(D.bg);cam.far=300;cam.updateProjectionMatrix();E.D=null}
const _sc=new THREE.Color(),SKYS=[[0,0x8ec5ee],[160,0x5b8fd6],[300,0x1a2a5c],[460,0x04060f]],SKYN=[[0,0x24334f],[160,0x141d33],[300,0x080c1a],[460,0x03040b]];
function shipRide(E,dt){const m=E.m,o=E.o;T+=dt;if(!E.D)spaceBuild(E);const D=E.D;
 const top=D.moon.position.y-350-14;let v=T<1.2?0:Math.min(62,1+Math.pow(T-1.2,2)*5);if(E.A<190)v=Math.min(v,30); /* بين الغيم أبطأ لحتى يبين المشهد */if(E.A>1600&&E.A<2500)v=Math.min(v,40); /* بين الكويكبات أبطأ */const rem=top-E.A;if(rem<400)v=Math.max(10,v*rem/400);E.A=Math.min(top,E.A+v*dt);
 twSpaceFx(E,D,m,dt);
m.position.y=o.y+E.A;m.rotation.y+=dt*.25;shipFlame(m,T<1.2?.35+T*.3:1);
 if(T<2&&Math.random()<dt*40)spark(m.position.x+rnd(-3,3),.3,m.position.z+rnd(-3,3),DCOL[curTh]||0xa89878,3,5,1.2,.8);
 /* لون السما حسب العلو */const SK=D.nt?SKYN:SKYS;let c0=SK[0],c1=SK[SK.length-1];for(let i=0;i<SK.length-1;i++)if(E.A>=SK[i][0]&&E.A<SK[i+1][0]){c0=SK[i];c1=SK[i+1];break}D.earth.visible=E.A>230;if(D.ecl)D.ecl.rotation.y+=dt*.02;D.earth.rotation.y+=dt*.008;
 const kk=E.A>=SK[SK.length-1][0]?1:(E.A-c0[0])/(c1[0]-c0[0]);scene.background.setHex(c0[1]).lerp(_sc.setHex(c1[1]),kk);
 D.st.position.copy(m.position);D.st.material.opacity=D.nt?Math.min(1,.55+E.A/400):Math.max(0,Math.min(1,(E.A-240)/200));
 /* الكاميرا: ورا المركبة وتحتها شوي، وكل ما تقرّب عالقمر بتتطلّع لفوق */
 const up=Math.max(0,Math.min(1,(E.A-(top-900))/700)),cd=T<2?14+T*3:20+Math.sin(T*.11)*4,yw=.35+Math.sin(T*.07)*.9; /* الكاميرا بتلف ببطء حوالين المركبة لحتى تتغيّر اللقطة بالرحلة الطويلة */
 cam.position.set(m.position.x+Math.sin(yw)*cd,m.position.y+2-up*10+Math.sin(T*.6)*.6+Math.sin(T*.05)*4,m.position.z+Math.cos(yw)*cd);
 cam.lookAt(m.position.x,m.position.y+5+up*60,m.position.z-up*20);engineVol(.3,1+Math.min(.4,T*.04));
 if(E.A>=top-40&&!E.fade){E.fade=1;EVF.c='0,0,0';EVF.to=1}
 if(E.fade&&EVF.a>.97&&!E.swap){E.swap=1;spaceClear(E);state='adwait';lvAd(mission+1,()=>evSwap())}}
function evStart(){if(EV)return;const k=evKind();let m,s,from;
 if(k==='heli'){m=makeHeli();s=evSpot();const a=Math.atan2(s.x,s.z+30);from={x:s.x+Math.sin(a)*70,y:42,z:s.z+Math.cos(a)*70};m.position.set(from.x,from.y,from.z);m.rotation.set(0,Math.atan2(-(s.z-from.z),s.x-from.x),0)}
 else if(k==='ship'){spaceLoad();m=shipModel();s=evSpot();from={x:s.x,y:75,z:s.z};m.position.set(from.x,from.y,from.z)}
 else if(k==='truck'){m=TRUCK.clone();s=evLane();from={x:s.x,y:0,z:78};m.position.set(s.x,0,78);m.rotation.y=Math.PI}
 else{m=SEAM.boat.clone();s=BOAT_SPOT();from={x:98,y:-.35,z:s.z};m.position.set(98,-.35,s.z);m.rotation.y=-Math.PI/2}
 if(k==='heli')setTimeout(()=>{if(EV&&EV.k==='heli'&&state!=='evac')lzWave(EV)},1500);
 scene.add(m);const mk=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,9,20,1,true),new THREE.MeshBasicMaterial({color:0x5dff8a,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}));
 mk.position.set(s.x+(k==='boat'?-4:0),4.5,s.z);scene.add(mk);EV={k,m,s,from,ph:'in',t:0,mk,sm:0,hold:k==='heli'?20:0};
 hqStop();toast(tl(k==='ship'?'📻 القيادة: مركبة فضائية نازلة لعندك! روح عالدخان الأخضر، الوجهة: القمر 🌕':k==='heli'?'📻 القيادة: الهليكوبتر جايتك! روح عالدخان الأخضر':k==='truck'?'📻 القيادة: الشاحنة جايتك! روح عالدخان الأخضر':'📻 القيادة: القارب جايك عالشط! روح عالدخان الأخضر',
  k==='ship'?'📻 HQ: A spaceship is landing for you! Head for the green smoke. Destination: the Moon 🌕':k==='heli'?'📻 HQ: Helicopter inbound! Head for the green smoke':k==='truck'?'📻 HQ: Truck inbound! Head for the green smoke':'📻 HQ: Boat inbound to the shore! Head for the green smoke'),4500);play('alert',.6)}
function evClear(){if(!EV)return;if(EV.m&&EV.m!==plane)scene.remove(EV.m);if(EV.mk)scene.remove(EV.mk);EV=null}
function evPos(k,s){return k==='ship'?{x:s.x,y:0,z:s.z}:k==='heli'?{x:s.x,y:1.25,z:s.z}:k==='truck'?{x:s.x,y:0,z:s.z}:{x:s.x,y:-.35,z:s.z}}
/* المركبة بتوصل وبتستنّاك؛ بتركب لما تقرّب منها */
function evTick(dt){const E=EV;if(!E)return;E.t+=dt;const m=E.m;
 if(E.mk){E.mk.material.opacity=.12+.1*Math.abs(Math.sin(E.t*3));if((E.sm-=dt)<=0){E.sm=.22;evSmoke(E.s.x+(E.k==='boat'?-4:0),E.s.z)}}
 if(E.k==='heli'&&m.userData.ro)spinHeli(m,dt);
 if(E.ph==='hold'){const ok=state==='play'||state==='portal';if(ok)E.hold-=dt;m.position.y=16+Math.sin(E.t*1.3)*.5;m.rotation.z=Math.sin(E.t*.9)*.05;const c=Math.ceil(E.hold);
  if(c!==E.hc&&(c%5===0||c<=3)&&c>0){E.hc=c;toast(tl('🚁 اصمد '+c+' ثانية لحتى تنزل الهليكوبتر','🚁 Hold on '+c+' more seconds until the chopper lands'),1400)}
  if(E.hold<=10&&!E.w2){E.w2=1;lzWave(E)}if(E.hold<=0){E.hold=0;E.ph='in';E.t=0;E.from={x:m.position.x,y:m.position.y,z:m.position.z};toast(tl('🚁 الهليكوبتر نازلة! روح عالدخان','🚁 The chopper is landing! Get to the smoke'),2200)}}
 if(E.ph==='in'){const to0=evPos(E.k,E.s),to=E.hold>0?{x:to0.x,y:16,z:to0.z}:to0,L=E.k==='heli'?7:E.k==='truck'?7.5:6,k=Math.min(1,E.t/L),e=1-Math.pow(1-k,3);
  m.position.set(E.from.x+(to.x-E.from.x)*e,E.from.y+(to.y-E.from.y)*(E.k==='heli'?Math.pow(e,1.6):e),E.from.z+(to.z-E.from.z)*e);
  if(E.k==='heli'){m.rotation.z=(1-k)*.12;if(m.position.y<6&&Math.random()<dt*14)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),DCOL[curTh]||0xa89878,2,4,.8,.5)}
  if(E.k==='ship'){shipFlame(m,.25+.6*(1-k));m.rotation.y+=dt*.3;if(m.position.y<8&&Math.random()<dt*30)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),DCOL[curTh]||0xa89878,3,5,1,.7)}
  if(E.k==='truck'&&Math.random()<dt*10)spark(m.position.x+rnd(-1,1),.3,m.position.z+2.5,DCOL[curTh]||0xa89878,2,2,.9,.4);
  if(E.k==='boat'&&Math.random()<dt*12)spark(m.position.x+3,.1,m.position.z+rnd(-1,1),0xe8f4ff,2,3,.5,.3);
  if(k>=1){if(E.hold>0){E.ph='hold';E.t=0;E.hc=0;play('alert',.6)}else{E.ph='wait';toast(tl('✅ وصلت! اركب','✅ It\'s here! Get in'))}}}
 if(E.k==='ship'&&E.ph==='wait')shipFlame(m,0);
 if(E.ph==='wait'&&(state==='play'||state==='portal'||state==='hunt')&&!P.userData.climb&&P.position.y<1.5&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!tankOn()&&!horseOn()&&!boatOn()){
  const d=Math.hypot(P.position.x-m.position.x,P.position.z-m.position.z);if(d<(E.k==='boat'?5:4.2))evBoard()}}
function evBoard(){const E=EV;setScope(false);hide();state='evac';T=0;E.ph='out';E.t=0;E.pk=1;pkShow(()=>{E.pk=2});P.visible=false;P.userData.swim=false;if(E.mk){scene.remove(E.mk);E.mk=null}
 E.o={x:E.m.position.x,y:E.m.position.y,z:E.m.position.z,h:E.m.rotation.y};E.swap=0;document.body.classList.add('cine');sty('tools','display','none');
 try{engineStart(E.k==='heli'?'heli':E.k==='ship'?'jet':E.k)}catch(e){}SND.pick&&SND.pick();toast(E.k==='ship'?tl('🚀 انطلاق! الوجهة: القمر 🌕','🚀 Liftoff! Destination: the Moon 🌕'):tl('🚀 يلّا عالمقر الجديد!','🚀 Off to the next enemy base!'))}
/* الرحلة: المركبة بتطلع والكاميرا بتلحقها، وبنص الغيم بتنبنى المرحلة الجاية */
function evRide(dt){const E=EV,m=E.m,o=E.o;
 if(E.pk===1){if(E.k==='heli')spinHeli(m,dt);orbit(m.position.x,m.position.y+1,m.position.z,15,.32,camYaw);return} /* ناطر تختار كرت */
 if(E.k==='truck')return chaseRide(E,dt);if(E.k==='ship')return shipRide(E,dt);T+=dt;let cx,cy,cz,d=22,pi=.32,yw=camYaw;
 if(E.k==='heli'){spinHeli(m,dt);const up=Math.max(0,T-.8),fw=Math.max(0,T-1.8),dir=Math.atan2(o.z+30,o.x)||0;
  m.position.y=o.y+Math.min(48,up*up*3.2);const sp=Math.min(26,fw*9);m.position.x+=Math.cos(dir)*sp*dt;m.position.z+=Math.sin(dir)*sp*dt;
  m.rotation.y+=(Math.atan2(-Math.sin(dir),Math.cos(dir))-m.rotation.y)*Math.min(1,dt*1.5);m.rotation.z=-Math.min(.22,fw*.08);
  yw=Math.atan2(-Math.cos(dir),-Math.sin(dir))+.6;cx=m.position.x;cy=m.position.y;cz=m.position.z;d=20+T*1.5;pi=.18;
  if(T>3.2)EVF.c='255,255,255'}
 else{const sp=Math.min(E.k==='truck'?24:30,T*7);if(E.k==='truck'){m.position.z+=sp*dt;m.rotation.y+=(0-m.rotation.y)*Math.min(1,dt*2);if(Math.random()<dt*24)spark(m.position.x+rnd(-1.4,1.4),.3,m.position.z-2.8,DCOL[curTh]||0xa89878,3,3,1.1,.6);EVF.c='196,170,128'}
  else{m.position.x+=sp*dt;m.rotation.y+=(Math.PI/2-m.rotation.y)*Math.min(1,dt*2);m.position.y=-.35+Math.sin(T*9)*.05;if(Math.random()<dt*30)spark(m.position.x-3,.1,m.position.z+rnd(-1.2,1.2),0xf2f8ff,3,4,.6,.35);EVF.c='226,236,244'}
  cx=m.position.x;cy=m.position.y+1.2;cz=m.position.z;yw=E.k==='truck'?Math.PI*1.0+.5:-Math.PI/2+.5;d=16;pi=.3}
 orbit(cx,cy,cz,d,pi,yw);engineVol(.25,1+Math.min(.3,T*.05));
 if(T>3.6)EVF.to=1;if(T>5.1&&!E.swap){E.swap=1;state='adwait';lvAd(mission+1,()=>evSwap())}}
/* بنص الغيم: منبني المرحلة الجاية، ومنحطّ المركبة نفسها بأوّلها */
function evSwap(){const E=EV;let m=E.m;EV=null;mission++;UNL=false;window.NODROP=E.k==='truck'||E.k==='ship';try{startMission(true)}finally{window.NODROP=0}
 if(E.k==='boat'&&curTh!=='coast'){scene.remove(m);m=makeHeli();E.k='heli'} /* المرحلة الجاية ما فيها بحر: بتكمّل بالهليكوبتر بعد الضباب */
 if(E.k==='heli'){if(plane)scene.remove(plane);m.userData.props=[];m.position.set(-48,55,DZ);m.rotation.set(0,0,0);scene.add(m);plane=m;try{engineStart('heli')}catch(e){}}
 else{if(plane){scene.remove(plane);plane=null}engineStop();const L=E.k==='ship'?shipSpot():E.k==='truck'?evLane()||{x:0,z:26}:BOAT_SPOT();
  scene.add(m);const from=E.k==='ship'?{x:L.x,y:70,z:L.z}:E.k==='truck'?{x:L.x,y:0,z:80}:{x:100,y:-.35,z:L.z};m.position.set(from.x,from.y,from.z);if(E.k!=='ship')m.rotation.y=E.k==='truck'?Math.PI:-Math.PI/2;
  EV={k:E.k,m,s:L,from,ph:'arr',t:0};state='evin';T=0;P.visible=false;P.position.set(L.x,0,L.z);try{engineStart(E.k==='ship'?'jet':E.k)}catch(e){}}
 EVF.to=0;document.body.classList.remove('cine')}
/* الوصول بالشاحنة أو القارب: بتنزل قدّام القاعدة الجديدة وبتكمّل */
function evArrive(dt){const E=EV,m=E.m;T+=dt;const to=evPos(E.k,E.s),L=5.5,k=Math.min(1,T/L),e=1-Math.pow(1-k,2.4);
 if(E.k==='ship'){const L2=8,k2=Math.min(1,T/L2),e2=1-Math.pow(1-k2,2.2);m.position.set(to.x,E.from.y*(1-e2),to.z);m.rotation.y+=dt*.3*(1-k2);shipFlame(m,k2<1?.3+.7*(1-k2):0);
  if(m.position.y<10&&k2<1&&Math.random()<dt*30)spark(m.position.x+rnd(-4,4),.2,m.position.z+rnd(-4,4),0xc8c8c8,3,5,1.2,.9);
  orbit(m.position.x,m.position.y+4,m.position.z,20-k2*4,.22+k2*.1,.5);engineVol(.3*(1-k2*.7),1);
  if(k2>=1){const q={x:to.x+3.6,y:0,z:to.z+1.5};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';sty('jump','display','none');engineStop();E.ph='go';E.t=0;
   toast(tl('🌕 هبطت عالقمر! المعركة الأخيرة','🌕 You landed on the Moon! The final battle'),3500);follow()}return}
 m.position.x=E.from.x+(to.x-E.from.x)*e;m.position.z=E.from.z+(to.z-E.from.z)*e;
 if(E.k==='truck'){if(Math.random()<dt*20*(1-k))spark(m.position.x+rnd(-1.4,1.4),.3,m.position.z+2.8,DCOL[curTh]||0xa89878,3,3,1,.6)}else{m.position.y=-.35+Math.sin(T*9)*.05*(1-k);if(Math.random()<dt*24*(1-k))spark(m.position.x+3,.1,m.position.z+rnd(-1,1),0xf2f8ff,3,4,.6,.35)}
 orbit(m.position.x,1.2,m.position.z,15-k*3,.32,E.k==='truck'?.5:-Math.PI/2-.5+Math.PI);engineVol(.25*(1-k*.6),1);
 if(k>=1){const side=E.k==='truck'?{x:to.x+3.2,z:to.z-2.6}:{x:53.5,z:to.z};const q={x:side.x,y:0,z:side.z};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;
  jumped=true;state='play';sty('jump','display','none');engineStop();E.ph='go';E.t=0;toast('🎯 '+NAMES[(mission-1)%3]);follow()}}
/* بعد ما تنزل: المركبة بترجع من مطرح ما إجت */
function evLeave(dt){const E=EV;if(!E||E.ph!=='go')return;E.t+=dt;const m=E.m,sp=Math.min(20,E.t*5);
 if(E.k==='ship'){if(E.t>2){m.position.y+=Math.min(40,(E.t-2)*(E.t-2)*4)*dt;shipFlame(m,1)}} else if(E.k==='truck'){m.position.z+=sp*.7*dt} /* بترجع لورا */else{m.rotation.y+=(Math.PI/2-m.rotation.y)*Math.min(1,dt*1.2);m.position.x+=sp*dt}
 if(E.t>7){scene.remove(m);EV=null}}
/* طبقة الغيم/الغبرة يلي بتغطّي الشاشة وقت تبديل المرحلة */
function evFog(dt){const f=EVF;f.a+=(f.to-f.a)*Math.min(1,dt*(f.to?2.6:1.4));if(Math.abs(f.to-f.a)<.003)f.a=f.to;const el=$('evfog');if(!el)return;
 if(f.a<.004){if(el.style.display!=='none')el.style.display='none';return}el.style.display='block';el.style.opacity=f.a.toFixed(3);
 el.style.background='radial-gradient(ellipse at 50% 55%,rgba('+f.c+',1) 0%,rgba('+f.c+',.97) 55%,rgba('+f.c+',.9) 100%)'}
/* ===== بعد المرحلة 21: كروت قدرات، أعداء جداد (درع، درون، مدرّعة)، وغارة جوية ===== */
['perk','evfog'].forEach(id=>{const el=document.getElementById(id);if(el)document.body.appendChild(el)}); /* لازم يكونوا مباشرة تحت body لحتى ما يختفوا مع الواجهة */
var PK;try{PK=JSON.parse(localStorage.getItem('mk_pk')||'{}')}catch(e){PK={}}PK=PK||{};
const pkSave=()=>{try{localStorage.setItem('mk_pk',JSON.stringify(PK))}catch(e){}};
const PKS=[{k:'dmg',e:'💥',n:['طلقة أقوى','Harder hits'],d:['+12% ضرر','+12% damage'],max:3},
 {k:'arm',e:'🛡️',n:['جلد أقسى','Tough skin'],d:['ضرر أقل عليك 8%','Take 8% less damage'],max:3},
 {k:'spd',e:'🏃',n:['رجلين خفاف','Light feet'],d:['+6% سرعة','+6% speed'],max:3},
 {k:'hp',e:'❤️',n:['قلب أسد','Lionheart'],d:['+15 صحة','+15 max health'],max:3},
 {k:'gren',e:'💣',n:['جعبة قنابل','Grenade belt'],d:['+1 قنبلة كل مرحلة','+1 grenade per level'],max:2},
 {k:'reg',e:'🩹',n:['شفا سريع','Fast healing'],d:['صحتك بترجع لحالها شوي شوي','Slowly regain health'],max:3},
 {k:'air',e:'✈️',n:['غارة جوية','Airstrike'],d:['زر غارة جوية مرة كل مرحلة','An airstrike button once per level'],max:2},
 {k:'inc',e:'🔥',n:['طلقات حارقة','Incendiary rounds'],d:['العدو يلي بتصيبه بيولّع شوي','Enemies you hit catch fire'],max:2},
 {k:'crawl',e:'🐍',n:['زحف سريع','Fast crawl'],d:['+40% سرعة وإنت منبطح','+40% speed while prone'],max:2},
 {k:'cash',e:'💵',n:['صيّاد غنايم','Loot hunter'],d:['+15% مصاري من الفوز','+15% cash from wins'],max:3}];
const pkM=(k,f)=>1+f*(PK[k]||0);
function pkShow(done){const pool=PKS.filter(p=>(PK[p.k]||0)<p.max);if(!pool.length)return done();const pick=[];while(pick.length<3&&pool.length)pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 const el=$('perk');el.innerHTML='<h3>'+tl('🃏 اختار قدرة جديدة','🃏 Pick a new ability')+'</h3><div class="pkr">'+pick.map((p,i)=>{const l=PK[p.k]||0;return'<button data-i="'+i+'"><i>'+p.e+'</i><b>'+tl(p.n[0],p.n[1])+'</b><small>'+tl(p.d[0],p.d[1])+'</small><u>'+'●'.repeat(l+1)+'○'.repeat(p.max-l-1)+'</u></button>'}).join('')+'</div>';
 el.style.display='flex';el.querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();if(el.style.display==='none')return;const p=pick[+b.dataset.i];PK[p.k]=(PK[p.k]||0)+1;pkSave();el.style.display='none';
  SND.pick&&SND.pick();toast(p.e+' '+tl(p.n[0],p.n[1])+' · '+tl(p.d[0],p.d[1]),2600);done()}))}
/* الغارة الجوية: 6 انفجارات على أكبر تجمّع أعداء قريب منك */
let AIRN=0;
{const b=document.createElement('button');b.id='airB';b.style.cssText='display:none;position:fixed;left:18px;bottom:190px;width:62px;height:62px;border-radius:50%;border:2px solid #ffcf4a;background:rgba(40,30,10,.78);color:#fff;font:800 15px system-ui;z-index:30;touch-action:none';
 document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();airStrike()})}
function airUI(){const on=state==='play'&&AIRN>0&&mission>=22;const b=$('airB');if(!b)return;b.style.display=on?'block':'none';if(on)b.textContent='✈️'+AIRN}
function airStrike(){if(state!=='play'||AIRN<=0)return;let best=null,bn=0;for(const e of en){if(e.hp<=0)continue;const q=e.g.position;if(dd(q,P.position)>55)continue;let n=0;for(const o of en)if(o.hp>0&&dd(o.g.position,q)<7)n++;if(n>bn){bn=n;best=q}}
 for(const a of APCS)if(a.hp>0&&dd(a.m.position,P.position)<55&&bn<3){best=a.m.position;bn=3}
 if(!best&&base&&base.hp>0)best=base.position;if(!best){toast(tl('✈️ ما في هدف قريب للغارة','✈️ No target close enough'));return}
 AIRN--;airUI();const t={x:best.x,z:best.z},a=Math.random()*6.28,ux=Math.sin(a),uz=Math.cos(a);play('missile',.9,.8);shakeT=Math.max(shakeT,.3);toast(tl('✈️ غارة جوية جاية!','✈️ Airstrike inbound!'),2000);
 for(let i=0;i<6;i++)setTimeout(()=>{if(state!=='play'&&state!=='hunt')return;const k=(i-2.5)*2.6,p={x:t.x+ux*k+rnd(-.8,.8),y:.5,z:t.z+uz*k+rnd(-.8,.8)};airBlast(p,true,{air:1});shakeT=Math.max(shakeT,.4)},700+i*150);
 setTimeout(airReinf,6500)}
/* بعد غارتك، العدو بيبعت دعم: 3 أو 4 عساكر بيوصلو ركض من طرف الساحة (لحتى الغارة ما تخلّص المرحلة لحالها) */
function airReinf(){if(state!=='play'||!base)return;const n=mission>=60?4:3,a=Math.random()*6.28;let k=0;
 for(let i=0;i<24&&k<n;i++){const b=a+i*.3,r=22+(i%3)*3,x=clamp(P.position.x+Math.sin(b)*r,-60,60),z=clamp(P.position.z+Math.cos(b)*r,-60,40);if(!free(x,z,.8))continue;spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;k++}
 if(k)toast(tl('📢 العدو بعت دعم بعد الغارة!','📢 The enemy sent backup after the airstrike!'),2600)}
/* عسكري الدرع: الرصاص من قدّام ما بيأثّر فيه، لفّ عليه أو ارميله قنبلة */
const SHG=new THREE.BoxGeometry(.9,1.25,.08),SHM=new THREE.MeshLambertMaterial({color:0x3c4048}),SHW=new THREE.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.55});
let SHL=[],DRN=[],APCS=[],SHHINT=0,APHINT=0;
function shieldOn(e){const g=new THREE.Group();g.add(new THREE.Mesh(SHG,SHM));const w=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.1),SHW);w.position.set(0,.38,.02);g.add(w);scene.add(g);e.shd=g;SHL.push(e)}
function shBlock(e,b,p){if(!e.shd||!e.shd.visible)return false;const r=e.g.rotation.y,fx=Math.sin(r),fz=Math.cos(r),l=Math.hypot(b.vx,b.vz)||1;if((b.vx*fx+b.vz*fz)/l>-.35)return false;
 spark(p.x,1.2,p.z,0xcfe6ff,6,3,.3);SND.wall(near(p));if(!SHHINT&&b.team){SHHINT=1;toast(tl('🛡️ معه درع! لفّ عليه من الجنب أو ارميله قنبلة','🛡️ He has a shield! Flank him or use a grenade'),3500)}return true}
/* درون الاستطلاع: إذا شافك بينادي كل الأعداء عليك */
function droneMake(x,z){const g=new THREE.Group(),dk=lam(0x23262b);bx(.9,.22,.9,dk,0,0,0,g);for(const [a,c] of [[1,1],[1,-1],[-1,1],[-1,-1]]){bx(.7,.06,.08,dk,a*.4,0,c*.4,g).rotation.y=a*c*.78;const r=cyl(.32,.32,.02,0x111111,a*.62,.12,c*.62,g);r.userData.rot=1}
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x44ff66}));eye.position.set(0,-.15,.42);g.add(eye);g.position.set(x,6.5,z);scene.add(g);DRN.push({g,eye,hp:4+ML()/5,ax:x,az:z,a:Math.random()*6.28,s:0,al:0,dead:0,t:0})}
/* المدرّعة: رشاش، والرصاص ما بيخرقها: بدها قنبلة أو قاذف أو دبابة */
function apcMake(){const m=jeepModel();const t=new THREE.Group();bx(1.5,.5,1.5,lam(0x3a4030),0,0,0,t);const gun=cyl(.07,.07,1.6,0x151515,0,.05,.9,t);gun.rotation.x=Math.PI/2;bx(1.9,.6,.12,lam(0x30352a),0,-.1,.8,t);t.position.y=1.75;m.add(t);
 const a=Math.random()*6.28,R=24;m.position.set(Math.sin(a)*R,0,-30+Math.cos(a)*R);scene.add(m);APCS.push({m,t,hp:34+ML()*.6,a,R,dir:Math.random()<.5?1:-1,cd:rnd(1.5,3),bn:0,bt:0,dead:0});}
function nxSetup(){GRN.max=3+(PK.gren||0);GRN.n=GRN.max;AIRN=mission>=22?(PK.air||0):0;airUI();
 if(mission<22||isTower()||isTrain())return nx2Setup();const m=mission,cand=en.filter(e=>!e.boss&&!e.queen&&(e.kind==='field'||e.kind==='rush'||e.kind==='yard'));
 for(let i=0;i<Math.min(m>=40?5:3,1+Math.floor((m-22)/12))&&cand.length;i++){const e=cand.splice(Math.floor(Math.random()*cand.length),1)[0];shieldOn(e);e.hp*=1.3}
 if(m>=24){const n=m>=70?3:m>=40?2:1;for(let i=0;i<n;i++){const a=Math.random()*6.28;droneMake(Math.sin(a)*14,-24+Math.cos(a)*10)}}
 if(m>=27)for(let i=0;i<(m>=80?3:m>=45?2:1);i++)apcMake();nx2Setup()}
function nxClear(){for(const e of SHL)if(e.shd)scene.remove(e.shd);SHL=[];for(const d of DRN)scene.remove(d.g);DRN=[];for(const a of APCS)scene.remove(a.m);APCS=[];const b=$('airB');if(b)b.style.display='none';nx2Clear()}
function nxBul(b,p){for(const d of DOGS)if(!d.dead&&p.y<1.5&&Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<.75){d.hp-=b.wi===4?99:b.d;if(b.team&&PK.inc)d.hp-=.4*PK.inc;spark(p.x,.7,p.z,0x8a1c14,5,2,.3);SND.flesh(near(p));return true}
 for(const d of DRN)if(!d.dead&&Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<1.2&&Math.abs(p.y-d.g.position.y)<2.4){d.hp-=b.wi===4?99:b.d;spark(p.x,d.g.position.y,p.z,0xffcc66,5,2,.3);SND.wall(near(p));return true}
 for(const a of APCS)if(!a.dead&&p.y<2.8&&Math.hypot(p.x-a.m.position.x,p.z-a.m.position.z)<2.1){if(b.wi===4)a.hp-=14*dmgM();else{spark(p.x,p.y,p.z,0xffdd88,4,2,.25);if(!APHINT){APHINT=1;toast(tl('🚙 المدرّعة ما بيخرقها الرصاص · قنبلة أو قاذف أو دبابة','🚙 Bullets bounce off the armored car · use a grenade, rocket or tank'),3500)}}SND.wall(near(p));return true}
 return false}
function nxBlast(x,z,r,dm){if(FV.rg&&!FV.rg.open&&Math.hypot(x,z+43)<r+1.5)rgOpen();for(const d of DOGS)if(!d.dead&&Math.hypot(x-d.g.position.x,z-d.g.position.z)<r)d.hp-=dm;for(const a of APCS)if(!a.dead&&Math.hypot(x-a.m.position.x,z-a.m.position.z)<r+1.5)a.hp-=dm;for(const d of DRN)if(!d.dead&&Math.hypot(x-d.g.position.x,z-d.g.position.z)<r&&d.g.position.y<9)d.hp-=dm}
function nxTarget(){let best=null,bd=30;for(const d of DOGS){if(d.dead)continue;const q=d.g.position,dist=dd(q,P.position);if(dist<bd&&sight(P.position,q)){bd=dist;best={pos:q,skip:null,vy:(.6-1.35)/Math.max(1,dist)*34}}}for(const d of DRN){if(d.dead)continue;const q=d.g.position,dist=dd(q,P.position);if(dist<bd){bd=dist;best={pos:q,skip:null,vy:(q.y-1.1)/Math.max(1,dist)*34}}}
 for(const a of APCS){if(a.dead)continue;const q=a.m.position,dist=dd(q,P.position);if(dist<bd&&sight(P.position,q)){bd=dist;best={pos:q,skip:null,vy:0}}}return best}
function nxTick(dt){nx2Tick(dt);if(PK.reg&&hp>0&&hp<MAXHP())hp=Math.min(MAXHP(),hp+.5*PK.reg*dt);airUI();
 for(const e of SHL){const g=e.shd;if(!g)continue;if(e.hp<=0){if(!g.userData.down){g.userData.down=1;g.rotation.x=-Math.PI/2;g.position.y=.06}continue}
  const r=e.g.rotation.y,s=e.g.scale.x;g.position.set(e.g.position.x+Math.sin(r)*.55*s,e.g.position.y+1.05*s,e.g.position.z+Math.cos(r)*.55*s);g.rotation.set(0,r,0);g.scale.setScalar(s)}
 const pp=P.position;
 for(const d of DRN){const g=d.g;d.t+=dt;g.children.forEach(o=>{if(o.userData.rot)o.rotation.y+=dt*40});
  if(d.dead){d.vy=(d.vy||0)-14*dt;g.position.y+=d.vy*dt;g.rotation.z+=dt*4;if(g.position.y<.3&&!d.gone){d.gone=1;boomAt(g.position.x,.4,g.position.z,false);scene.remove(g)}continue}
  if(d.hp<=0){d.dead=1;cash+=25;toast(tl('🛸 وقّعت الدرون! +25 💵','🛸 Drone down! +25 💵'));continue}
  const dist=Math.hypot(pp.x-g.position.x,pp.z-g.position.z),see=dist<22&&state==='play'&&!vehNow();
  if(d.al>0){d.al-=dt;const tx=pp.x,tz=pp.z;g.position.x+=(tx-g.position.x)*Math.min(1,dt*.9);g.position.z+=(tz-g.position.z)*Math.min(1,dt*.9);d.eye.material.color.setHex(Math.floor(d.t*6)%2?0xff2a1a:0x550000);
   if(d.al<=0){d.s=0}if((d.ra=(d.ra||0)-dt)<=0&&d.al>0){d.ra=5;for(const e of en)if(e.hp>0&&dd(e.g.position,pp)<45)e.spot=1}}
  else{d.a+=dt*.45;const tx=d.ax+Math.sin(d.a)*12,tz=d.az+Math.cos(d.a)*12;g.position.x+=(tx-g.position.x)*Math.min(1,dt*1.5);g.position.z+=(tz-g.position.z)*Math.min(1,dt*1.5);
   d.eye.material.color.setHex(see?(Math.floor(d.t*10)%2?0xffcc00:0x553300):0x44ff66);if(see){d.s+=dt;if(d.s>1.6){d.al=12;d.ra=0;play('alert',.8);toast(tl('🛸 الدرون كشفك! الأعداء جايين','🛸 The drone spotted you! Enemies incoming'),2600)}}else d.s=Math.max(0,d.s-dt)}
  g.position.y=6.5+Math.sin(d.t*2)*.25;g.rotation.y+=dt*.6}
 for(const a of APCS){const m=a.m;if(a.dead)continue;if(a.hp<=0){a.dead=1;boomAt(m.position.x,1.2,m.position.z,true);blast3d(m.position.x,1,m.position.z,1.4);m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0x1e1e1e);if(o.material.map)o.material.map=null}});cash+=80;toast(tl('🚙💥 دمّرت المدرّعة! +80 💵','🚙💥 Armored car destroyed! +80 💵'));continue}
  const na=a.a+a.dir*dt*3/a.R,nx=Math.sin(na)*a.R,nz=-30+Math.cos(na)*a.R;if(cov.some(o=>!o.low&&inside(o,nx,nz,1.9))||dd({x:nx,z:nz},pp)<3)a.dir*=-1;else{a.a=na;m.position.x=nx;m.position.z=nz;m.rotation.y=Math.atan2(Math.cos(na)*a.dir,-Math.sin(na)*a.dir)}
  const dx=pp.x-m.position.x,dz=pp.z-m.position.z,dist=Math.hypot(dx,dz),see=dist<32&&state==='play'&&sight(m.position,pp);a.t.rotation.y=Math.atan2(dx,dz)-m.rotation.y;
  a.cd-=dt;if(see&&a.cd<=0&&!a.bn){a.bn=5;a.bt=0}
  if(a.bn>0){a.bt-=dt;if(a.bt<=0){const q={x:m.position.x,y:1.2,z:m.position.z};shoot(q,dx,dz,false,1,.06,null,0);a.bt=.13;a.bn--;SND.shot(2,near(q)*.8);if(!a.bn)a.cd=rnd(1.8,2.6)}}}}
/* ===== الهروب تحت النار: سيارات العدو بتلحق الشاحنة، وإنت بتطخ من الرشاش يلي ورا (دعسة عالشاشة أو زر المسافة) ===== */
let CHH=0;const CHTG=new THREE.BoxGeometry(.07,.07,1),CHTM=new THREE.MeshBasicMaterial({color:0xffd27a}),CHTE=new THREE.MeshBasicMaterial({color:0xff6a4a});
addEventListener('pointerdown',()=>{CHH=1});addEventListener('pointerup',()=>{CHH=0});addEventListener('pointercancel',()=>{CHH=0});
const angTo=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function chPos(C,s){if(s<=C.L1)return{x:C.x0,z:C.z0+s,h:0};const a=C.a0+(s-C.L1)/C.r;return{x:Math.sin(a)*C.r,z:Math.cos(a)*C.r,h:a+Math.PI/2}}
function tracer(a,b,mat){const L=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z),o=new THREE.Mesh(CHTG,mat);o.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);o.scale.z=L;o.lookAt(b.x,b.y,b.z);scene.add(o);setTimeout(()=>scene.remove(o),70)}
function chaseRide(E,dt){const m=E.m;T+=dt;let C=E.cs;
 if(!C){C=E.cs={s:0,x0:m.position.x,z0:m.position.z,L1:Math.max(4,64-m.position.z),r:Math.hypot(m.position.x,64),a0:Math.atan2(m.position.x,64),J:[],cd:0,on:0,kill:0,over:0}}
 const v=Math.min(8.5,1+T*3);C.s+=v*dt;const q=chPos(C,C.s);m.position.x=q.x;m.position.z=q.z;m.rotation.y+=angTo(q.h,m.rotation.y)*Math.min(1,dt*3);
 if(Math.random()<dt*20)spark(m.position.x-Math.sin(m.rotation.y)*2.8+rnd(-1,1),.3,m.position.z-Math.cos(m.rotation.y)*2.8,DCOL[curTh]||0xa89878,3,3,1,.6);
 if(!C.on&&T>1){C.on=1;const n=mission>=40?3:2;for(let i=0;i<n;i++){const j={m:jeepModel(),s:C.s-15-i*7,off:i%2?1.8:-1.8,hp:10+Math.floor(mission/8),cd:rnd(1.2,2.2),dead:0};scene.add(j.m);C.J.push(j)}
  play('alert',.7);toast(tl('🔫 العدو لاحقك! دعوس عالشاشة لتطخ من الشاحنة','🔫 They are chasing you! Tap the screen to fire from the truck'),3200)}
 const tp={x:m.position.x,y:2.3,z:m.position.z};let alive=0;
 for(const [i,j] of C.J.entries()){if(j.dead){j.vy=(j.vy||0)-12*dt;if(j.m.position.y>-3){j.m.position.y+=j.vy*dt*.2;j.m.rotation.z+=dt*1.5}continue}alive++;
  const gap=C.s-j.s,jv=v+clamp((gap-9-i*4)*.9,-3,7);j.s+=jv*dt;const p=chPos(C,Math.max(0,j.s)),off=j.off+Math.sin(T*1.4+i*2)*1.1;
  j.m.position.set(p.x+Math.cos(p.h)*off,0,p.z-Math.sin(p.h)*off);j.m.rotation.y+=angTo(p.h,j.m.rotation.y)*Math.min(1,dt*4);
  if(Math.random()<dt*14)spark(j.m.position.x,.3,j.m.position.z,DCOL[curTh]||0xa89878,2,2,.8,.5);
  j.cd-=dt;if(j.cd<=0&&gap<28){j.cd=rnd(1,1.8);const a={x:j.m.position.x,y:1.6,z:j.m.position.z};tracer(a,{x:tp.x+rnd(-1,1),y:tp.y,z:tp.z+rnd(-1,1)},CHTE);SND.shot(0,.5);
   if(Math.random()<.65){hp=Math.max(1,hp-1.6*armM());spark(tp.x,tp.y,tp.z,0xffcc66,4,2,.25);SND.wall(.5)}}}
 C.cd-=dt;if((CHH||K[' ']||fb)&&C.cd<=0&&$('perk').style.display!=='flex'){let best=null,bd=40;for(const j of C.J)if(!j.dead){const d=dd(j.m.position,m.position);if(d<bd){bd=d;best=j}}
  if(best){C.cd=.2;const b={x:best.m.position.x+rnd(-.5,.5),y:1.1,z:best.m.position.z+rnd(-.5,.5)};tracer(tp,b,CHTM);SND.shot(1,.7);spark(b.x,b.y,b.z,0xffcc66,4,2,.25);best.hp-=1*pkM('dmg',.12);
   if(best.hp<=0){best.dead=1;boomAt(best.m.position.x,1,best.m.position.z,true);blast3d(best.m.position.x,1,best.m.position.z,1.1);best.m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.setHex(0x1e1e1e);o.material.map=null}});cash+=40;C.kill++;
    toast(C.kill===C.J.length?tl('🔥 خلّصت عليهن كلّن! +40 💵','🔥 Got them all! +40 💵'):tl('💥 فجّرت سيارة! +40 💵','💥 Car destroyed! +40 💵'),1800)}}}
 orbit(m.position.x,1.6,m.position.z,19,.44,m.rotation.y+.5);engineVol(.25,1+Math.min(.3,T*.05));
 if(!C.over&&(C.s>C.L1+52||T>18||(C.on&&!alive&&T>4&&C.s>C.L1+20)))C.over=T;EVF.c='196,170,128';
 if(C.over){EVF.to=1;if(T>C.over+1.5&&!E.swap){E.swap=1;for(const j of C.J)scene.remove(j.m);state='adwait';lvAd(mission+1,()=>evSwap())}}}
/* احمِ الهليكوبتر: موجة أعداء بتهجم عمكان الإنزال وهي عم تنزل */
function lzWave(E){const n=mission>=40?4:3;let k=0;for(let i=0;i<n;i++){const a=Math.random()*6.28;let x=E.s.x+Math.sin(a)*26,z=E.s.z+Math.cos(a)*26,ok=0;
  for(let t=0;t<20&&!ok;t++){const b=a+t*.3;x=E.s.x+Math.sin(b)*26;z=E.s.z+Math.cos(b)*26;ok=Math.abs(x)<70&&Math.abs(z)<70&&!inFort({x,z})&&!cov.some(o=>!o.low&&inside(o,x,z,.8))}
  if(!ok)continue;spawnEnemy('rush');const e=en[en.length-1];e.g.position.set(x,0,z);e.spot=1;k++}
 if(k)toast(tl('📻 العدو جاي عالهليكوبتر! غطّيها لحتى تنزل','📻 Enemies are rushing the landing zone! Cover the chopper'),3200)}
/* ===== بعد المرحلة 21 (2): كلاب، مسعف، أحداث مفاجئة، زعيم مختلف لكل جبهة ===== */
const okSpot=(x,z,r)=>Math.abs(x)<70&&Math.abs(z)<70&&!inFort({x,z})&&!cov.some(o=>!o.low&&inside(o,x,z,r||.8))&&!(typeof seaAt==='function'&&seaAt({x,z}));
let DOGS=[],DOGHINT=0,MEDS=[],RVQ=[],MEDHINT=0,NEV=null,BTK=null,BHC=0;
/* الكلب: بيركض عليك، بيعضّ، وبينبح فبيكشف مكانك لكل الأعداء القراب */
function dogMake(x,z){const g=new THREE.Group(),c=[0x6b4a2b,0x2b2622,0x9a7a52][Math.floor(Math.random()*3)],fur=lam(c),dk=lam(0x1a1614);
 bx(.34,.34,.95,fur,0,.62,0,g);const h=new THREE.Group();h.position.set(0,.82,.52);g.add(h);bx(.3,.3,.32,fur,0,0,.06,h);bx(.18,.16,.24,fur,0,-.06,.3,h);bx(.08,.07,.05,dk,0,-.01,.43,h);
 bx(.07,.14,.05,dk,-.11,.2,-.02,h).rotation.z=.25;bx(.07,.14,.05,dk,.11,.2,-.02,h).rotation.z=-.25;const tl0=bx(.06,.06,.4,fur,0,.78,-.6,g);tl0.rotation.x=-.7;
 const legs=[];for(const [lx,lz] of [[-.12,.34],[.12,.34],[-.12,-.34],[.12,-.34]]){const p=new THREE.Group();p.position.set(lx,.5,lz);bx(.09,.5,.09,fur,0,-.25,0,p);g.add(p);legs.push(p)}
 g.position.set(x,0,z);g.rotation.y=Math.random()*6.28;scene.add(g);DOGS.push({g,legs,tail:tl0,hp:3+ML()/8,hx:x,hz:z,st:0,t:Math.random()*9,bk:0,bt:0,dead:0,wa:Math.random()*6.28})}
function dogBark(d){tone(520,300,.09,.3,'square');tone(480,280,.1,.28,'square',.16);const p=d.g.position;for(const e of en)if(e.hp>0&&dd(e.g.position,p)<35)e.spot=1}
function dogTick(dt){const pp=P.position,vn=vehNow();
 for(const d of DOGS){const g=d.g,p=g.position;d.t+=dt;
  if(d.dead){d.dt=(d.dt||0)+dt;g.rotation.z=Math.min(1.5,d.dt*5);if(d.dt>5&&g.parent)scene.remove(g);continue}
  if(d.hp<=0){d.dead=1;cash+=15;tone(700,240,.35,.3,'sawtooth');toast(tl('🐕 خلصت من الكلب +15 💵','🐕 Dog down +15 💵'),1500);continue}
  const dx=pp.x-p.x,dz=pp.z-p.z,dist=Math.hypot(dx,dz);let tx,tz,sp;
  if(!d.st&&state==='play'&&(dist<9||dist<24&&sight(p,pp))){d.st=1;dogBark(d);d.bk=4;if(!DOGHINT){DOGHINT=1;toast(tl('🐕 الكلاب شافتك وعم تنبح! خلّص عليها قبل ما تجيب الكل','🐕 The dogs smelled you and are barking! Take them down fast'),3200)}}
  if(d.st){tx=pp.x;tz=pp.z;sp=dist<1.4?0:7.6;if((d.bk-=dt)<=0){d.bk=4;dogBark(d)}
   d.bt-=dt;if(dist<1.5&&d.bt<=0&&!vn&&state==='play'&&!P.userData.dying&&!(INV>0)){d.bt=.8;hp-=5*armM();SND.hurt();buzz(30);spark(pp.x,.8,pp.z,0x8a1c14,5,2,.3)}}
  else{d.wa+=dt*.4;tx=d.hx+Math.sin(d.wa)*5;tz=d.hz+Math.cos(d.wa*1.3)*5;sp=1.6}
  let moved=0;if(sp>0){const a0=Math.atan2(tx-p.x,tz-p.z);for(const da of [0,.7,-.7,1.4,-1.4]){const a=a0+da,nx=p.x+Math.sin(a)*sp*dt,nz=p.z+Math.cos(a)*sp*dt;
    if(!cov.some(o=>!o.low&&inside(o,nx,nz,.35))){p.x=nx;p.z=nz;g.rotation.y+=angTo(a,g.rotation.y)*Math.min(1,dt*10);moved=1;break}}}
  const sw=moved?Math.sin(d.t*(sp>3?16:7))*(sp>3?.8:.35):0;d.legs[0].rotation.x=d.legs[3].rotation.x=sw;d.legs[1].rotation.x=d.legs[2].rotation.x=-sw;d.tail.rotation.y=Math.sin(d.t*12)*.5}}
/* المسعف: إذا مات حدا قريب منه بيركض عليه وبيرجّعه، اقتله أول */
function nxDie(e){if(e.med||!MEDS.length||mission<22)return;const p=e.g.position;if(MEDS.some(m=>m.hp>0&&en.includes(m)&&dd(m.g.position,p)<32))RVQ.push({x:p.x,z:p.z,kind:e.kind==='guard'||e.kind==='snip'?'yard':e.kind,t:0})}
function medTick(dt){RVQ.forEach(r=>r.t+=dt);RVQ=RVQ.filter(r=>r.t<40);
 for(const m of MEDS){if(m.hp<=0||!en.includes(m)){m.job=null;continue}const p=m.g.position;
  if(!m.job){let b=null,bd=32;for(const r of RVQ)if(!r.tk){const d=Math.hypot(r.x-p.x,r.z-p.z);if(d<bd){bd=d;b=r}}if(b&&(m.rvn||0)<4){b.tk=1;m.job=b;m.rt=0;if(!MEDHINT){MEDHINT=1;toast(tl('💉 المسعف رايح يرجّع رفيقه! اقتله قبل ما يوصل','💉 The medic is going to revive his buddy! Kill him first'),3200)}}}
  if(m.job){const j=m.job,dx=j.x-p.x,dz=j.z-p.z,l=Math.hypot(dx,dz);m.cd=Math.max(m.cd,.6);m.g.rotation.y=Math.atan2(dx,dz);
   if(l>.9){const nx=p.x+dx/l*4.4*dt,nz=p.z+dz/l*4.4*dt;if(!cov.some(o=>!o.low&&inside(o,nx,nz,.3))){p.x=nx;p.z=nz}else{p.x+=dz/l*4.4*dt*m.side;p.z-=dx/l*4.4*dt*m.side}anim(m.g,dt,false)}
   else{m.rt+=dt;anim(m.g,dt,true);if(Math.random()<dt*8)spark(j.x,.5,j.z,0x7dff9a,2,1.5,.5,.4);
    if(m.rt>2.6){spawnEnemy(j.kind||'yard');const e=en[en.length-1];e.g.position.set(j.x,0,j.z);e.hp=Math.max(2,e.hp*.6);e.spot=1;spark(j.x,1,j.z,0x7dff9a,18,3,.8,.8);m.rvn=(m.rvn||0)+1;m.job=null;
     RVQ.splice(RVQ.indexOf(j),1);toast(tl('💉 المسعف رجّع واحد منهن!','💉 The medic revived one of them!'),1800)}}}}}
function medMark(e){e.med=1;MEDS.push(e);const w=lam(0xf2f2f2),r=lam(0xd01818);bx(.4,.4,.05,w,0,1.25,-.24,e.g);bx(.26,.07,.02,r,0,1.25,-.27,e.g);bx(.07,.26,.02,r,0,1.25,-.27,e.g);bx(.16,.16,.16,w,.27,1.2,0,e.g)}
/* أحداث مفاجئة بنص المرحلة */
const NVF=()=>R.domElement;
function nevStart(){const ks=['air','trk','sand','dark'].filter(k=>k!==(window.NEVL||''));const k=ks[Math.floor(Math.random()*ks.length)];window.NEVL=k;NEV={k,t:0,done:0};play('alert',.7);
 if(k==='air'){toast(tl('⚠️ غارة جوية للعدو! اهرب من الدواير الحمرا','⚠️ Enemy airstrike! Get out of the red circles'),3200);NEV.R=[];const a=Math.random()*6.28,ux=Math.sin(a),uz=Math.cos(a);
  for(let i=0;i<5;i++){const k2=(i-2)*4.2,x=P.position.x+ux*k2+rnd(-1,1),z=P.position.z+uz*k2+rnd(-1,1),r=new THREE.Mesh(geo('nevr',()=>new THREE.RingGeometry(3.1,3.6,32)),BRM.clone());r.rotation.x=-Math.PI/2;r.position.set(x,.08,z);scene.add(r);NEV.R.push({r,x,z,T:2.6+i*.35})}}
 else if(k==='trk'){const pp=P.position,a=Math.atan2(pp.x,pp.z+30)+rnd(-.6,.6);let ex=pp.x+Math.sin(a)*16,ez=pp.z+Math.cos(a)*16;for(let i=0;i<12&&!okSpot(ex,ez,2.5);i++){const b=a+i*.5;ex=pp.x+Math.sin(b)*16;ez=pp.z+Math.cos(b)*16}
  const m=TRUCK?TRUCK.clone():jeepModel(),sx=clamp(ex*1.9,-74,74),sz=clamp(ez*1.9,-74,74);m.position.set(sx,0,sz);m.rotation.y=Math.atan2(ex-sx,ez-sz);scene.add(m);NEV.m=m;NEV.a={x:sx,z:sz};NEV.b={x:ex,z:ez};
  toast(tl('🚚 تعزيزات للعدو جاية بالشاحنة!','🚚 Enemy reinforcements arriving by truck!'),3000)}
 else if(k==='sand'){const F=scene.fog;NEV.f={n:F.near,f:F.far,c:F.color.getHex()};toast(tl(curTh==='mountain'?'🌨️ عاصفة تلج! ما في رؤية منيحة':'🌪️ عاصفة رملية! ما في رؤية منيحة',curTh==='mountain'?'🌨️ Snowstorm! Visibility is low':'🌪️ Sandstorm! Visibility is low'),3000)}
 else{toast(tl('🔌 الكهربا انقطعت!','🔌 The power is out!'),2200)}}
function nevEnd(){const E=NEV;if(!E)return;if(E.R)E.R.forEach(o=>scene.remove(o.r));if(E.m)scene.remove(E.m);if(E.f){const F=scene.fog;F.near=E.f.n;F.far=E.f.f;F.color.setHex(E.f.c)}NVF().style.filter='';sty('nvov','display','none');sty('sandov','display','none');NEV=null}
function nevTick(dt){if(!NEV){if(mission>=22&&state==='play'&&!EV&&!isTower()&&!isTrain()&&!UNL){NEVT-=dt;if(NEVT<=0){NEVT=1e9;nevStart()}}return}
 const E=NEV;if(state!=='play'&&state!=='portal'){return}E.t+=dt;
 if(E.k==='air'){for(const o of E.R){if(o.done)continue;o.r.material.opacity=.35+.35*Math.abs(Math.sin(E.t*8));if(E.t>=o.T){o.done=1;scene.remove(o.r);boomAt(o.x,.6,o.z,true);blast3d(o.x,.8,o.z,1.2);shakeT=Math.max(shakeT,.5);
    if(dd(P.position,o)<3.6&&!vehNow()){hp-=24*armM();SND.hurt();buzz(60)}for(const e of en)if(e.hp>0&&dd(e.g.position,o)<3.6)e.hp-=10;nxBlast(o.x,o.z,3.6,10)}}if(E.R.every(o=>o.done))nevEnd()}
 else if(E.k==='trk'){const m=E.m,k=Math.min(1,E.t/6),e=1-Math.pow(1-k,2);m.position.x=E.a.x+(E.b.x-E.a.x)*e;m.position.z=E.a.z+(E.b.z-E.a.z)*e;if(k<1&&Math.random()<dt*10)spark(m.position.x,.3,m.position.z,DCOL[curTh]||0xa89878,2,2,.8,.5);
  if(k>=1&&!E.done){E.done=1;const n=mission>=45?5:4;for(let i=0;i<n;i++){spawnEnemy('rush');const q=en[en.length-1];let x=m.position.x+rnd(-2.5,2.5),z=m.position.z+rnd(-2.5,2.5);if(!okSpot(x,z,.6)){x=m.position.x;z=m.position.z}q.g.position.set(x,0,z);q.spot=1}
   toast(tl('🚚 نزلوا من الشاحنة! انتبه','🚚 They\'re jumping out! Watch out'),2000)}if(E.t>40)nevEnd()}
 else if(E.k==='sand'){const F=scene.fog,L=26,k=E.t<2?E.t/2:E.t>L-2?Math.max(0,(L-E.t)/2):1;F.near=E.f.n+(4-E.f.n)*k;F.far=E.f.f+(26-E.f.f)*k;F.color.setHex(curTh==='mountain'?0xdde4ea:0xc8a878);
  const o=$('sandov');o.style.display='block';o.style.opacity=(.45*k).toFixed(2);o.style.background=curTh==='mountain'?'rgba(230,236,242,.6)':'rgba(196,150,96,.6)';if(E.t>L)nevEnd()}
 else{const L=24,c=NVF();if(E.t<1.4)c.style.filter='brightness('+(1-.85*Math.min(1,E.t*3)).toFixed(2)+')';
  else{if(!E.nv){E.nv=1;toast(tl('🥽 لبست نظارة الرؤية الليلية','🥽 Night-vision goggles on'),2200);tone(1800,2400,.15,.12,'sine')}c.style.filter='brightness(1.35) sepia(1) hue-rotate(58deg) saturate(2.4) contrast(1.15)';sty('nvov','display','block')}
  if(E.t>L){nevEnd();toast(tl('💡 رجعت الكهربا','💡 Power is back'),1800)}}}
let NEVT=1e9;
/* زعيم مختلف لكل جبهة: قنّاص بيتنقّل، دبابة، أو بيطلب هليكوبترات */
function tankBossModel(){const g=new THREE.Group(),c=lam(0x3b4030),d=lam(0x22251d);bx(2.5,.85,3.6,c,0,.8,0,g);bx(.6,.75,3.9,d,-1.3,.45,0,g);bx(.6,.75,3.9,d,1.3,.45,0,g);
 const t=new THREE.Group();t.position.y=1.5;g.add(t);bx(1.7,.62,1.8,c,0,0,-.1,t);const br=cyl(.12,.12,2.5,0x1c1f18,0,.05,1.9,t);br.rotation.x=Math.PI/2;bx(.5,.3,.5,d,.45,.45,-.3,t);
 const r=new THREE.Mesh(new THREE.RingGeometry(1.9,2.2,32),BRM.clone());r.rotation.x=-Math.PI/2;r.position.y=.06;r.material.opacity=.6;g.add(r);scene.add(g);return{g,t}}
function bsSetup(){const e=en.find(e=>e.cb);if(!e||mission<30)return;const st=['snip','tank','heli'][((Math.round((mission-20)/10))-1)%3];e.bs=st;
 if(st==='snip'){e.kind='snip';e.hp=Math.round(e.hp*.8);e.hp0=e.hp;e.sj=7}
 if(st==='tank'){e.tk=1;e.hp=Math.round(e.hp*1.25);e.hp0=e.hp;BTK=Object.assign(tankBossModel(),{e});BTK.g.position.copy(e.g.position)}
 if(st==='heli'){e.hc=8}}
function bsEm(e){return e.bs==='snip'?tl('قنّاص: بيتنقّل من مكان لمكان · لما تشوف الليزر اختبئ','Sniper: keeps relocating · hide when you see the laser'):e.bs==='tank'?tl('راكب دبابة: الرصاص ما بيخرقها · قنابل وقاذف','Rides a tank: bullets bounce off · grenades and rockets'):e.bs==='heli'?tl('بيطلب هليكوبترات كل شوي · خلّص عليه بسرعة','Keeps calling in helicopters · finish him fast'):''}
function tkBlock(e,b,p){if(b.wi===4)return false;spark(p.x,1.4,p.z,0xffdd88,4,2,.25);SND.wall(near(p));if(!APHINT&&b.team){APHINT=1;toast(tl('🛡️ دبابة الزعيم ما بيخرقها الرصاص · قنبلة أو قاذف','🛡️ Bullets bounce off the boss tank · use grenades or rockets'),3500)}return true}
function bsTick(dt){const e=en.find(e=>e.bs);
 if(BTK){const g=BTK.g;if(!e||e.hp<=0){if(!BTK.dead){BTK.dead=1;boomAt(g.position.x,1.4,g.position.z,true);blast3d(g.position.x,1.2,g.position.z,1.8);g.traverse(o=>{if(o.isMesh&&o.material.color){o.material=o.material.clone();o.material.color.setHex(0x1c1c1c)}})}}
  else{e.g.visible=false;const p=e.g.position,dx=p.x-g.position.x,dz=p.z-g.position.z,l=Math.hypot(dx,dz);if(l>.02)g.rotation.y+=angTo(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*3);g.position.set(p.x,0,p.z);
   BTK.t.rotation.y=Math.atan2(P.position.x-p.x,P.position.z-p.z)-g.rotation.y;if(l>.02&&Math.random()<dt*10)spark(p.x,.3,p.z,DCOL[curTh]||0xa89878,2,2,.8,.5)}}
 if(!e||e.hp<=0||state!=='play')return;
 if(e.bs==='snip'&&e.spot){e.sj-=dt;if(e.sj<=0||(e.lh0!=null&&e.hp<e.lh0-e.hp0*.12)){e.sj=rnd(7,10);e.lh0=e.hp;const pp=P.position;let x=0,z=0,ok=0;
   for(let i=0;i<30&&!ok;i++){const a=Math.random()*6.28,r=rnd(22,34);x=pp.x+Math.sin(a)*r;z=pp.z+Math.cos(a)*r;ok=okSpot(x,z,1)&&sight({x,z},pp)}
   if(ok){const o=e.g.position;spark(o.x,1,o.z,0x9a9a9a,16,3,.9,1.3);o.set(x,0,z);e.aim=0;laser(e,false);e.mv=null;toast(tl('🎯 القنّاص غيّر مكانه!','🎯 The sniper moved!'),1500)}}
  if(e.lh0==null)e.lh0=e.hp}
 if(e.bs==='heli'&&e.spot){e.hc-=dt;if(e.hc<=0&&BHC<4){e.hc=24;BHC++;spawnEH(1);play('alert',.7);toast(tl('📻 الزعيم طلب هليكوبتر!','📻 The boss called in a helicopter!'),2400)}}}
function nx2Setup(){if(mission<22||isTower()||isTrain())return fvClear();const m=mission,cand=en.filter(e=>!e.boss&&!e.queen&&!e.shd&&(e.kind==='field'||e.kind==='yard'||e.kind==='rush'));
 if(m>=23){const n=m>=45?3:2;let k=0;for(let i=0;i<40&&k<n;i++){const a=Math.random()*6.28,r=rnd(14,30),x=Math.sin(a)*r,z=-26+Math.cos(a)*r;if(okSpot(x,z,1)){dogMake(x,z);k++}}}
 if(m>=26)for(let i=0;i<(m>=55?2:1)&&cand.length;i++)medMark(cand.splice(Math.floor(Math.random()*cand.length),1)[0]);
 NEVT=rnd(35,60);bsSetup();fvSetup()}
function nx2Clear(){fvClear();for(const d of DOGS)scene.remove(d.g);DOGS=[];MEDS=[];RVQ=[];nevEnd();NEVT=1e9;if(BTK){scene.remove(BTK.g);BTK=null}BHC=0}
function nx2Tick(dt){for(const e of en)if(e.burn>0){e.burn-=dt;e.hp-=dt*.5*(PK.inc||0)*(1+ML()/40);if(Math.random()<dt*14){const q=e.g.position;spark(q.x+rnd(-.3,.3),rnd(.6,1.7),q.z+rnd(-.3,.3),Math.random()<.5?0xff7a1a:0xffc23a,2,1.5,.4,.5)}}
 if(mission<22)return;dogTick(dt);medTick(dt);nevTick(dt);bsTick(dt)}
{const mk=(id,css)=>{const d=document.createElement('div');d.id=id;d.style.cssText='display:none;position:fixed;inset:0;pointer-events:none;z-index:6;'+css;document.body.appendChild(d)};
 mk('nvov','background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.85) 100%),repeating-linear-gradient(0deg,rgba(0,0,0,.12) 0 2px,transparent 2px 4px)');mk('sandov','transition:opacity .4s')}
/* أشكال قواعد مختلفة: باب خلفي بينفتح بالتفجير، وسور داخلي حوالين المقر */
let FV={ms:[],cv:[],rg:null};
function fvClear(){for(const m of FV.ms)scene.remove(m);for(const c of FV.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}FV={ms:[],cv:[],rg:null}}
function fvBox(w,h,d,x,z,mat){const m=bx(w,h,d,mat||M_fort,x,h/2,z,scene);FV.ms.push(m);return m}
function fvSetup(){fvClear();if(mission<22||isTower()||isTrain())return;const v=mission%4;if(!v)return;
 if(v&1){for(const f of FSEG)if(!f.horiz||Math.abs(f.pz+43)>.1||Math.abs(f.px)>2)continue;else{f.broken=true;for(const m of f.ms)m.visible=false;(f.o.holes||(f.o.holes=[])).push({c:f.px,w:f.s/2+.05})}
  [-2.9,2.9].forEach(x=>{fvBox(.7,3.9,1.3,x,-43,M_conc)});const doors=[-1,1].map(k=>{const h=new THREE.Group();h.position.set(k*2.55,0,-43);scene.add(h);FV.ms.push(h);bx(2.5,2.9,.26,0x4a4f55,-k*1.25,1.45,0,h);[.5,1.45,2.4].forEach(y=>bx(2.5,.14,.34,0x2a2d31,-k*1.25,y,0,h));return h});
  const c={x:0,z:-43,hx:2.6,hz:.45,low:false,fort:1,h:2.9};cov.push(c);FV.cv.push(c);FV.rg={doors,c,open:false}}
 if(v&2){const g=(mission%8<4?1:-1)*4.4,Z=-22.4,X=7.6,H=2.2,wall=(x0,x1,z0,z1)=>{const w=Math.max(.8,x1-x0),d=Math.max(.8,z1-z0),x=(x0+x1)/2,z=(z0+z1)/2;fvBox(w,H,d,x,z);cov.push({x,z,hx:w/2,hz:d/2,low:false});FV.cv.push(cov[cov.length-1])};
  wall(-X,g-1.6,Z-.4,Z+.4);wall(g+1.6,X,Z-.4,Z+.4);wall(-X-.4,-X+.4,-36,Z+.4);wall(X-.4,X+.4,-36,Z+.4)}
 for(const e of en){const q=e.g.position;if(!FV.cv.some(o=>inside(o,q.x,q.z,.4)))continue;for(let i=1;i<40;i++){const a=i*2.4,r=.6+i*.25,x=q.x+Math.sin(a)*r,z=q.z+Math.cos(a)*r;if(!cov.some(o=>!o.low&&inside(o,x,z,.4))){q.x=x;q.z=z;break}}}
 setTimeout(()=>{if(state==='play'||state==='drop')toast(v===1?tl('🏰 القاعدة هالمرة إلها باب خلفي · فجّره وفوت من ورا','🏰 This base has a back gate · blow it and sneak in'):v===2?tl('🏰 في سور داخلي حوالين المقر','🏰 There is an inner wall around the HQ'):tl('🏰 باب خلفي وسور داخلي هالمرة','🏰 Back gate and an inner wall this time'),3200)},6000)}
function rgOpen(){const G=FV.rg;if(!G||G.open)return;G.open=true;const i=cov.indexOf(G.c);if(i>=0)cov.splice(i,1);G.doors.forEach((h,k)=>{h.rotation.x=-1.45;h.position.z=-43+(k?1.4:1.6)});
 spark(0,1.5,-43,0x8d8b82,18,7,1.4,1.5);blast3d(0,1.4,-43,1.3);play('gate_smash',.9,.8);shakeT=Math.max(shakeT,.5);toast(tl('💥 فتحت الباب الخلفي!','💥 Back gate blown open!'),2400)}
/* ===== بعد مرحلة القطار: بتسوق القطار وبتوصل فيه لقاعدة العدو بالمرحلة الجاية ===== */
let TRV=null;
const trNextOK=()=>mission>=22&&mission<LV.length&&!(LV[mission]&&(LV[mission].tower||LV[mission].train));
function trRide(){const R=TRN;hide();sty('trnB','display','none');state='trride';T=0;R.dist=0;R.fog=0;R.sw=0;R.v=Math.max(R.v,6);P.visible=false;document.body.classList.add('cine');EVF.c='196,170,128';
 try{engineStart('train')}catch(e){}toast(tl('🚆 إنت السائق! ⬆️ دفّش الجويستيك لقدّام لتسرّع · يلّا عالقاعدة الجاية','🚆 You are driving! Push the joystick ⬆️ to speed up · on to the next base'),3800)}
function trRideTick(dt){const R=TRN;T+=dt;const thr=-(jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0));R.v=clamp(R.v+(thr>.12?thr*10:thr<-.12?thr*6:1.5)*dt,6,34);trainScroll(dt);R.dist+=R.v*dt;
 engineVol(.08+R.v*.005,.7+R.v*.018);orbit(R.cab.x,2.4,R.cab.z,17,.3,Math.PI*.75+Math.sin(T*.25)*.5);
 txt('on','🚆 '+Math.round(R.v*3.6)+' '+tl('كم/س · القاعدة الجاية قدّامك','km/h · next base ahead'));
 if(!R.fog&&(R.dist>170||T>16)){R.fog=1;EVF.to=1}if(R.fog&&EVF.a>.96&&!R.sw){R.sw=1;state='adwait';lvAd(mission+1,()=>trSwap())}}
function locoModel(){const w=new THREE.Group();if(TRM){const c=TRM.clone();w.add(c);c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);c.position.x-=(b.min.x+b.max.x)/2;c.position.y-=b.min.y;c.position.z-=b.min.z}
 else{bx(2.8,3,12,0x7a2b22,0,1.9,6,w);bx(2.6,1.2,3,0x222222,0,3.6,2,w);cyl(.4,.4,1.4,0x222222,0,3.9,8,w)}return w}
function trSwap(){mission++;UNL=false;window.NODROP=1;try{startMission(true)}finally{window.NODROP=0}if(plane){scene.remove(plane);plane=null}engineStop();
 const L=evLane()||{x:0,z:26},g=new THREE.Group(),bed=new THREE.Mesh(new THREE.PlaneGeometry(4.2,140),lam(0x6b5d4f));bed.rotation.x=-Math.PI/2;bed.position.set(L.x,.03,L.z+66);g.add(bed);
 [-.75,.75].forEach(k=>bx(.1,.14,140,0x8d8f93,L.x+k,.1,L.z+66,g));for(let z=L.z-4;z<L.z+136;z+=1.2)bx(2.6,.06,.26,0x4a3426,L.x,.05,z,g);scene.add(g);
 const m=locoModel();m.position.set(L.x,0,L.z+110);scene.add(m);TRV={g,m,L,from:L.z+110,to:L.z-2,ph:'arr',t:0};state='trin';T=0;P.visible=false;P.position.set(L.x,0,L.z);
 try{engineStart('train')}catch(e){}EVF.to=0}
function trArrive(dt){const V=TRV;T+=dt;const k=Math.min(1,T/6),e=1-Math.pow(1-k,2.4);V.m.position.z=V.from+(V.to-V.from)*e;engineVol(.2*(1-k*.6),.9);
 if(Math.random()<dt*18*(1-k))spark(V.L.x+rnd(-1.3,1.3),.2,V.m.position.z+rnd(0,3),0xffc070,2,2,.4,.3);
 orbit(V.L.x,1.6,V.m.position.z+3,16-k*3,.3,.55);
 if(k>=1){const q={x:V.L.x+3.2,y:0,z:V.to+4};push(q,BODY);P.position.set(q.x,0,q.z);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';sty('jump','display','none');engineStop();
  document.body.classList.remove('cine');V.ph='go';V.t=0;toast('🎯 '+NAMES[(mission-1)%3]);follow()}}
function trLeave(dt){const V=TRV;V.t+=dt;V.m.position.z+=Math.min(14,V.t*3)*dt;if(V.t>12)trvClear()}
function trvClear(){if(!TRV)return;scene.remove(TRV.g);scene.remove(TRV.m);TRV=null}
/* ===== الدبابة بتدمّر كل شي: بتدعس الصناديق والأكياس والحواجز والشجر والصخور، وقذائفها كمان ===== */
const COV0=new Set(cov);let SMASH=[];const _sv=new THREE.Vector3(),_sm=new THREE.Matrix4(),_sm0=new THREE.Matrix4().makeScale(0,0,0);
function tkCanSmash(c){if(!c||c.fort||c===BASE_COV||c===gate.c||(FV.rg&&c===FV.rg.c))return false;const h=Math.max(c.r||0,c.hx||0,c.hz||0);return h<=6.5}
function tkSmash(c){if(!tkCanSmash(c))return;const i=cov.indexOf(c);if(i<0)return;cov.splice(i,1);const rec={c,ms:[],inst:[]};SMASH.push(rec);
 for(const cp of camps)if(cp.dc===c&&cp.hp>0)cp.hp=0;for(const t of turrets)if(!t.down&&inside(c,t.x,t.z,.6))t.hp=0;
 const rk=rocks.find(r=>r.c===c),tr=trees.find(t=>t.c===c);
 if(rk){rk.m.visible=false}else if(tr){tr.g.visible=false}
 else{const ex=new Set([P,...en.map(e=>e.g)]);[CAR,TANK,HELI,JET,HRS].forEach(v=>{if(v&&v.m)ex.add(v.m)});const hx=(c.r||c.hx)+.35,hz=(c.r||c.hz)+.35,lim=Math.max(hx,hz)*2+2.5;
  const walk=o=>{if(ex.has(o)||!o.visible)return;if(o.isMesh&&!o.isSkinnedMesh){if(o.isInstancedMesh){let ch=0;for(let k=0;k<o.count;k++){o.getMatrixAt(k,_sm);_sv.setFromMatrixPosition(_sm).applyMatrix4(o.matrixWorld);if(_sv.y<7&&Math.abs(_sv.x-c.x)<hx&&Math.abs(_sv.z-c.z)<hz){rec.inst.push([o,k,_sm.clone()]);o.setMatrixAt(k,_sm0);ch=1}}if(ch)o.instanceMatrix.needsUpdate=true}
    else{o.getWorldPosition(_sv);if(_sv.y<7&&Math.abs(_sv.x-c.x)<hx&&Math.abs(_sv.z-c.z)<hz){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const sc=Math.max(o.scale.x,o.scale.y,o.scale.z);if(g.boundingSphere.radius*sc*2<lim){o.visible=false;rec.ms.push(o)}}}}
   for(const k of o.children)walk(k)};walk(scene)}
 const col=DCOL[curTh]||0x8a7a60;spark(c.x,.8,c.z,0x6b4a2a,14,6,1.2,1.2);spark(c.x,.6,c.z,col,10,5,1,1.4);play('impact',.7,rnd(.7,.9));shakeT=Math.max(shakeT,.25);buzz(40)}
function tkArea(x,z,r){for(const c of cov.slice())if(tkCanSmash(c)&&(c.r?Math.hypot(c.x-x,c.z-z)<c.r+r:Math.abs(c.x-x)<c.hx+r&&Math.abs(c.z-z)<c.hz+r))tkSmash(c)}
function tkPlow(T,np){if(Math.abs(T.v)<1.2)return;const sg=Math.sign(T.v),fx=np.x+Math.sin(T.h)*sg*3.1,fz=np.z+Math.cos(T.h)*sg*3.1;
 for(const c of cov.slice()){if(!inside(c,fx,fz,1.7))continue;if(tkCanSmash(c))tkSmash(c);else if(c.fort&&c!==gate.c&&Math.abs(T.v)>3){if(FV.rg&&c===FV.rg.c)rgOpen();else if(fortBreach({x:fx,z:fz}))T.v*=.6}}}
function smashReset(){for(const r of SMASH){for(const o of r.ms)o.visible=true;for(const [o,k,m] of r.inst){o.setMatrixAt(k,m);o.instanceMatrix.needsUpdate=true}if(COV0.has(r.c)&&!cov.includes(r.c))cov.push(r.c)}SMASH=[]}
/* انفجار قذيفة القاذف: بيضرب كل الأعداء حوالين مكان الضربة */
function rpgBlast(p){boomAt(p.x,Math.max(.6,p.y),p.z,true);nxBlast(p.x,p.z,3.6,8*dmgM());for(const e of en)if(e.hp>0&&dd(e.g.position,p)<3.6){e.hp-=8*dmgM();e.lw=4;e.ld=dd(P.position,e.g.position)}
 if(dd(P.position,p)<2.5){hp-=12*armM();SND.hurt()}}
/* تحديث الأخطار كل فريم */
function levelUpdate(dt){themeTick(dt);if(state==='play'){MS.t+=dt;MS.minHp=Math.min(MS.minHp,hp/MAXHP())}
 /* أول ما تكمّل الشروط بتنتقل للمرحلة الجاية فوراً، حتى لو بنص المعركة */
 if(state==='play'&&!UNL&&reqOk(mission)){UNL=true;TOP=Math.max(TOP,mission+1);save();loadChar(chOf(mission+1));SND.win();hud();
  const ev=evacOK()&&!(TW&&TW.heli);openPortal(true);const n=mission+1;toast(isTower()||isTrain()?tl('🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · كمّل المهمة لآخرها','🔓 Objective complete! Level '+n+' unlocked · finish the mission'):ev?tl('🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · روح عالدخان الأخضر وقت ما بدك 🟢','🔓 Objective complete! Level '+n+' unlocked · head to the green smoke whenever you like 🟢'):'🔓 كمّلت الشرط! المرحلة '+n+' انفتحت · كمّل قتال واكسب، وادخل الحفرة وقت ما بدك 🕳️',4000)}
 for(const c of camps){if(c.hp<=0&&!c.down){c.down=true;if(c.pier)MS.pier=1;const i=cov.indexOf(c.dc);if(i>=0)cov.splice(i,1);boomAt(c.x,1,c.z,true);cash+=60;toast('🏕️ تم تدمير مخزن الذخيرة! +60 💵')}
  if(c.down&&c.bt<1.5){c.bt+=dt;c.dep.scale.y=Math.max(.05,1-c.bt*.7);if(Math.random()<dt*10)puff(c.x+rnd(-1,1),rnd(.5,1.5),c.z+rnd(-1,1),rnd(.6,1.1))}}
 for(const t of turrets){if(t.down)continue;if(t.hp<=0){t.down=true;boomAt(t.x,t.y+.5,t.z,false);t.head.visible=false;cash+=30;toast('🗼 سكّتت برج الرشاش! +30 💵');continue}
  const dx=P.position.x-t.x,dz=P.position.z-t.z,d=Math.hypot(dx,dz);if(d>30||state!=='play')continue;
  const ang=Math.atan2(dx,dz);t.head.rotation.y+=((ang-t.head.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*5);
  t.cd-=dt;if(t.cd<=0&&hiSight(t,P.position)){t.cd=Math.max(.7,1.4-ML()*.08);const from={x:t.x+Math.sin(ang)*1.3,y:t.y-1.35,z:t.z+Math.cos(ang)*1.3};
   shoot(from,dx,dz,false,1,.05,t.tc,-(t.y-1.35)/Math.max(1,d)*34*.9);SND.shot(1,near(from)*.8)}}
 for(let i=mines.length-1;i>=0;i--){const m=mines[i];m.t+=dt;m.l.visible=(m.t%1.2)<.18;
  if(state==='play'&&P.position.y<.3&&Math.hypot(P.position.x-m.x,P.position.z-m.z)<1){hp-=45*armM();boomAt(m.x,.3,m.z,true);toast('💣 دست على لغم! −45');SND.hurt();scene.remove(m.g);mines.splice(i,1)}}}
/* أهداف التصويب الإضافية: أبراج ومخازن */
function extraTarget(){let best=null,bd=26;
 for(const t of turrets)if(!t.down){const d=dd(t,P.position);if(d<bd&&hiSight(t,P.position)){bd=d;best={pos:{x:t.x,y:t.y,z:t.z},skip:t.tc,vy:(t.y-.6)/Math.max(1,d)*34}}}
 if(!best)for(const c of camps)if(!c.down){const d=dd(c,P.position);if(d<bd&&sight(P.position,c,c.dc)){bd=d;best={pos:{x:c.x,y:0,z:c.z},skip:c.dc,vy:0}}}
 return best||nxTarget()}
/* البرج عالي: ما بيحجبه غير اللي بعيد عنه أكتر من 3 متر (السور تحته ما بيحجبه) */
function hiSight(a,b){const d=dd(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){if(i*.4<3.2)continue;const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(cov.some(o=>!o.low&&inside(o,x,z,.05)))return false}return true}
const leftCamps=()=>camps.filter(c=>!c.down).length;
/* ===== مرحلة العمارة المهجورة: 12 طابق. كل طابق بينبنى لما توصله (الفيزيا كلها على ارتفاع 0)، والمدينة برّا الشبابيك بتنزل لتحت كل ما تطلع ===== */
const TWZ=600,TWF=12,TWH=3.4,TWX=16,TWD=12;
let TW=null,TWCP=0; /* TWCP: نقطة حفظ {m,f} إذا متت وعدت نفس المرحلة */
const isTower=()=>mission<=LV.length&&!!LV[mission-1].tower;
const M_tfloor=new THREE.MeshLambertMaterial({map:T_conc,color:0x9a958b}),M_troof=new THREE.MeshLambertMaterial({color:0x55524d});
const M_go=new THREE.MeshBasicMaterial({color:0x3dff7a}),M_stop=new THREE.MeshBasicMaterial({color:0xff3b30});
const winTex=tex(128,(g,s)=>{g.fillStyle='#5b5e62';g.fillRect(0,0,s,s);for(let y=0;y<2;y++)for(let x=0;x<4;x++){g.fillStyle=['#1a1c1f','#2d3a44','#3d4c57','#23272b'][Math.floor(Math.random()*4)];g.fillRect(x*32+6,y*64+10,20,40)}},1,1);
const padTex=tex(128,(g,s)=>{g.fillStyle='#3b3d40';g.fillRect(0,0,s,s);g.strokeStyle='#e8c21a';g.lineWidth=7;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='#f2f2f2';g.fillRect(38,30,13,68);g.fillRect(77,30,13,68);g.fillRect(38,57,52,13)},1,1);
const FADE=document.createElement('div');FADE.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:6';document.body.appendChild(FADE);
/* المدينة تحت: أرض وطرقات وأبنية حوالين العمارة */
BUILD.tower=B=>{const g=B.g;g.position.z=TWZ;
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(520,520),new THREE.MeshLambertMaterial({color:0x5f5c55}));gr.rotation.x=-Math.PI/2;g.add(gr);
 for(const [w,d,x,z] of [[520,10,0,22],[520,10,0,-34],[10,520,-30,0],[10,520,30,0]]){const r=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:0x2e2e30}));r.rotation.x=-Math.PI/2;r.position.set(x,.06,z);g.add(r)}
 const t=winTex.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,5);
 const n=110,m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({map:t}),n),c=new THREE.Color();let k=0;
 for(let i=0;i<400&&k<n;i++){const a=Math.random()*TAU,r=rnd(36,150),x=Math.sin(a)*r,z=Math.cos(a)*r;if([22,-34].some(q=>Math.abs(z-q)<11)||[-30,30].some(q=>Math.abs(x-q)<11))continue;
  const w=rnd(8,16),d=rnd(8,16),h=rnd(10,62);dum.position.set(x,h/2,z);dum.rotation.set(0,0,0);dum.scale.set(w,h,d);dum.updateMatrix();m.setMatrixAt(k,dum.matrix);c.setHSL(.08,rnd(.02,.12),rnd(.42,.72));m.setColorAt(k,c);k++}
 m.count=k;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;g.add(m)};
function twClear(){if(!TW)return;for(const o of TW.objs)scene.remove(o);for(const c of TW.cv){const i=cov.indexOf(c);if(i>=0)cov.splice(i,1)}TW.objs=[];TW.cv=[];FORTM=null}
const twEntry=f=>f===1?{x:0,z:9}:{x:((f-1)%2?1:-1)*12,z:-6.1};
function buildFloor(f){twClear();const t=TW,G=new THREE.Group();G.position.z=TWZ;scene.add(G);t.objs.push(G);t.f=f;t.open=false;t.gem=null;MS.floor=Math.max(MS.floor||0,f-1);
 const R=(s=>()=>((s=Math.imul(s,1103515245)+12345>>>0)/4294967296))(f*7919+13),rr=(a,b)=>a+(b-a)*R(),roof=f===TWF,ent=twEntry(f);t.ex=roof?0:(f%2?1:-1)*12;
 const C=(x,z,hx,hz,low,h)=>{const c={x,z:z+TWZ,hx,hz,low:!!low};if(h)c.h=h;cov.push(c);t.cv.push(c);return c},
  hit=(x,z,pad)=>t.cv.some(o=>inside(o,x,z+TWZ,pad));
 bx(33,.3,25,roof?M_troof:M_tfloor,0,-.15,0,G);
 /* الحيطان برّا: سميكة لحتى ما ينطلع منها ولا تنتسلق */
 C(0,-TWD-.3,TWX+1,.7);C(0,TWD+.3,TWX+1,.7);C(-TWX-.3,0,.7,TWD+1);C(TWX+.3,0,.7,TWD+1);
 const ph=roof?.9:1.1;bx(32.8,ph,.4,M_fort,0,ph/2,-TWD+.2,G);bx(32.8,ph,.4,M_fort,0,ph/2,TWD-.2,G);bx(.4,ph,24.4,M_fort,-TWX+.2,ph/2,0,G);bx(.4,ph,24.4,M_fort,TWX-.2,ph/2,0,G);
 if(!roof){for(let x=-TWX+.4;x<=TWX;x+=4){bx(.8,TWH,.8,M_fort,x,TWH/2,-TWD+.4,G);bx(.8,TWH,.8,M_fort,x,TWH/2,TWD-.4,G)}
  for(let z=-TWD+4.4;z<TWD-1;z+=4){bx(.8,TWH,.8,M_fort,-TWX+.4,TWH/2,z,G);bx(.8,TWH,.8,M_fort,TWX-.4,TWH/2,z,G)}
  bx(32.8,.6,.4,M_fort,0,TWH-.3,-TWD+.2,G);bx(.4,.6,24.4,M_fort,-TWX+.2,TWH-.3,0,G);bx(.4,.6,24.4,M_fort,TWX-.2,TWH-.3,0,G)}
 /* واجهة الطوابق اللي تحتك، والمدينة بتنزل لتحت */
 if(f>1){const h=(f-1)*TWH,tx=winTex.clone();tx.needsUpdate=true;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(8,f-1);
  const fa=new THREE.Mesh(new THREE.BoxGeometry(33.4,h,25.4),new THREE.MeshLambertMaterial({map:tx}));fa.position.y=-h/2-.31;G.add(fa)}
 if(THB.tower)THB.tower.g.position.y=-(f-1)*TWH-.35;
 if(!roof){
  for(const x of [-8,0,8])for(const z of [-3.5,3.5]){bx(.9,TWH,.9,M_fort,x,TWH/2,z,G);C(x,z,.45,.45)}
  /* حيط طولاني بنصّه بوابين، وحيط عرضاني ببوابة */
  const vx=(R()<.5?-1:1)*rr(3.6,6.2),gaps=new Set();while(gaps.size<2)gaps.add(Math.floor(R()*12));const low=Math.floor(R()*12);
  for(let i=0;i<12;i++){const z=-11+i*2;if(gaps.has(i)||Math.abs(z+3.5)<1.2&&false)continue;if(i===low){bx(.7,.6,1.8,0x6b665e,vx,.3,z,G);C(vx,z,.35,.9,true);continue}bx(.4,2.4,2,M_fort,vx,1.2,z,G);C(vx,z,.2,1,false,2.4)}
  const hz=(R()<.5?-1:1)*rr(.6,1.8),sd=-Math.sign(vx),x0=vx+sd*1,x1=sd*15.6,ng=Math.floor(R()*4);
  for(let i=0,x=x0;sd>0?x<x1:x>x1;i++,x+=sd*2){if(i===ng||Math.abs(x)%8<1.2||Math.abs(Math.abs(x)-8)<1.2)continue;bx(2,2.4,.4,M_fort,x,1.2,hz,G);C(x,hz,1,.2,false,2.4)}
  /* الدرج لفوق */
  const ex=t.ex,sg=Math.sign(ex);for(let i=0;i<7;i++){const h=(i+1)*.48;bx(3.2,h,.66,0x77736b,ex,h/2,-7.3-i*.66,G)}
  bx(.3,2.4,4.8,M_fort,ex-sg*1.8,1.2,-9.2,G);C(ex-sg*1.8,-9.2,.15,2.4,false,2.4);
  t.arrow=new THREE.Mesh(new THREE.ConeGeometry(.45,.9,4),M_stop);t.arrow.rotation.x=Math.PI;t.arrow.position.set(ex,3,-8.6);G.add(t.arrow)}
 else{t.arrow=null;const pad=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshLambertMaterial({map:padTex}));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,-4);G.add(pad);t.pad={x:0,z:-4};
  for(const [x,z] of [[-10,-7],[10,4],[-9,6]]){bx(2.2,1.2,1.6,0x9a9c9e,x,.6,z,G);bx(1.2,.1,1.2,0x55595c,x,1.25,z,G);C(x,z,1.1,.8,true)}
  for(const [x,z] of [[11,-8],[-12.5,0]]){cyl(1.3,1.3,3,0x6d6a63,x,1.5,z,G,12);cyl(1.35,1.35,.2,0x4a4844,x,3.05,z,G,12);const c={x,z:z+TWZ,r:1.35};cov.push(c);t.cv.push(c)}
  cyl(.08,.08,7,0x333333,6,3.5,9,G,6);bx(.8,.3,.3,0xa82822,6,6.6,9,G)}
 /* مدخل الدرج من تحت: فتحة سودا ودرابزين */
 if(f>1){const sg=Math.sign(ent.x),hole=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.6),new THREE.MeshBasicMaterial({color:0x0d0d0d}));hole.rotation.x=-Math.PI/2;hole.position.set(ent.x,.02,-9.3);G.add(hole);
  bx(3.4,.9,.12,0x3a3a3a,ent.x,.45,-7.45,G);C(ent.x,-7.45,1.7,.12,true);bx(.12,.9,3.8,0x3a3a3a,ent.x-sg*1.7,.45,-9.3,G);C(ent.x-sg*1.7,-9.3,.12,1.9,true)}
 /* أغراض مهدّمة: مكاتب وركام وخزاين وبراميل */
 if(!roof){const N=7+Math.floor(R()*4);for(let i=0,k=0;i<N&&k<300;k++){const x=rr(-14,14),z=rr(-10.5,10.5),ty=Math.floor(R()*5);
   if(Math.hypot(x-ent.x,z-ent.z)<3.2||Math.abs(x-t.ex)<3.2&&z<-5||hit(x,z,1.5))continue;i++;
   if(ty===0){bx(1.6,.78,.8,M_wood,x,.39,z,G);C(x,z,.8,.4,true)}
   else if(ty===1){for(let j=0;j<6;j++)bx(rr(.4,.9),rr(.25,.5),rr(.4,.9),0x6f6a62,x+rr(-.5,.5),rr(.15,.35),z+rr(-.5,.5),G).rotation.y=rr(0,3);C(x,z,.75,.75,true)}
   else if(ty===2){bx(.6,1.7,.5,0x56606a,x,.85,z,G);C(x,z,.3,.25)}
   else if(ty===3){cyl(.42,.42,1,0x7a3b22,x,.5,z,G,10);const c={x,z:z+TWZ,r:.45,low:true};cov.push(c);t.cv.push(c)}
   else{bx(2,.75,.9,0x5a3d3d,x,.38,z,G);bx(2,.5,.25,0x4a3232,x,.95,z-.33,G);C(x,z,1,.45,true)}}}
 G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});FORTM=null;
 /* الأعداء */
 const n=roof?5:Math.min(7,3+Math.floor(f/2.5));
 const putE=e=>{for(let k=0;k<200;k++){const x=rnd(-14,14),z=rnd(-10.5,10.5);if(Math.hypot(x-ent.x,z-ent.z)<9||cov.some(o=>inside(o,x,z+TWZ,.8)))continue;e.g.position.set(x,0,z+TWZ);return}e.g.position.set(-ent.x*.5||8,0,TWZ)};
 for(let i=0;i<n;i++){spawnEnemy(roof?'field':i===0&&f>=3?'rush':i===1&&f%4===0?'snip':'field');putE(en[en.length-1])}
 if(roof){spawnEnemy('field');const e=en[en.length-1];e.boss=true;e.hp=50+10*ML();e.g.scale.setScalar(1.35);putE(e)}
 total=en.length;
 if(f>1)toast(roof?'🏙️ السطح! اقضِ على الزعيم والحراس':'🏢 الطابق '+f+' من '+TWF)}
function startTower(){TW={f:0,objs:[],cv:[],open:false,fade:0,gem:null,heli:null,ht:0,done:false};const f0=TWCP&&TWCP.m===mission?TWCP.f:1;
 buildFloor(f0);const a=twEntry(f0);P.position.set(a.x,0,a.z+TWZ);P.rotation.y=Math.PI;P.visible=true;jumped=true;state='play';fx=0;fz=-1;
 toast(f0>1?'💾 رجعت من نقطة الحفظ: الطابق '+f0:'🏢 العمارة المهجورة: نظّف كل طابق وروح عالدرج لحتى السطح')}
function towerUpdate(dt){const t=TW,p=P.position,lz=p.z-TWZ,roof=t.f===TWF,clr=!en.length;
 if(t.arrow){t.arrow.position.y=3+Math.sin(performance.now()/250)*.25;t.arrow.material=clr?M_go:M_stop}
 sty('bf','width',((t.f-1)+(clr?1:0))/TWF*100+'%');
 if(!roof){txt('on',clr?'🪜 الطابق '+t.f+'/'+TWF+' نظيف: روح عالدرج':'🏢 الطابق '+t.f+'/'+TWF+' · ⚔️ نظّف الطابق: '+en.length);
  if(clr&&!t.open){t.open=true;MS.floor=Math.max(MS.floor||0,t.f);SND.pick();toast('✅ نظّفت الطابق! الدرج انفتح 🪜')}
  if(t.open&&!t.fade&&Math.abs(p.x-t.ex)<2.2&&lz<-6.5){t.fade=.001;SND.step()}}
 else{txt('on',clr?'💎 جيب الجوهرة عالهليبورت 🚁':'☠️ السطح · اقضِ على الزعيم والحراس: '+en.length);
  if(clr&&!t.gem){t.gem=gemModel();t.gem.position.set(t.pad.x,.9,t.pad.z+TWZ);scene.add(t.gem);t.objs.push(t.gem);toast('💎 الزعيم سقط! جيب الجوهرة عالهليبورت')}
  if(t.gem&&t.gem.visible){t.gem.rotation.y+=dt*2;if(Math.hypot(p.x-t.pad.x,lz-t.pad.z)<1.7){t.gem.visible=false;MS.floor=TWF;SND.pick();state='won';t.heli=makeHeli();scene.add(t.heli);t.objs.push(t.heli);t.ht=0;toast('🚁 الهليكوبتر جاية تشيلك!')}}}
 if(t.fade){const a=t.fade;t.fade+=dt;FADE.style.opacity=String(a<.35?a/.35:Math.max(0,1-(a-.35)/.35));
  if(a<.35&&t.fade>=.35){const nf=t.f+1;buildFloor(nf);const e=twEntry(nf);p.set(e.x,0,e.z+TWZ);P.rotation.y=Math.PI;
   if(nf===5||nf===9){TWCP={m:mission,f:nf};save();setTimeout(()=>toast('💾 نقطة حفظ: الطابق '+nf),1200)}}
  if(t.fade>=.7){t.fade=0;FADE.style.opacity='0'}}}
/* هليكوبتر AH-1W Cobra (Arion Digital، CC BY 4.0): منحمّلها بس من المرحلة 13، والمراوح منفصلة لتلف */
let HELIM=null,HELIW=0,HELIT=0,HELIL=0;
function loadHeli(){if(HELIM||HELIL)return;HELIL=1;fetch('vehicles/cobra.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);
  const piv=(re,name)=>{const ms=[];m.traverse(o=>{if(o.isMesh&&re.test(o.name||o.parent&&o.parent.name))ms.push(o)});if(!ms.length)return;const bb=new THREE.Box3();ms.forEach(o=>bb.expandByObject(o));
   const p=new THREE.Group();p.name=name;bb.getCenter(p.position);m.add(p);m.updateMatrixWorld(true);ms.forEach(o=>p.attach(o))};
  piv(/KEEP_(RotA|Rot_)/,'ROT');piv(/KEEP_HT/,'TROT');
  const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);inner.rotation.y=Math.PI/2; /* المقدمة على +x متل الموديل القديم */
  w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);const k=11/bb.getSize(new THREE.Vector3()).x;inner.scale.setScalar(k);
  w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-1.25-bb.min.y,-c.z);
  w.traverse(o=>{if(o.isMesh)o.castShadow=true});HELIM=w;
  if(HELI&&!HELI.dead){const o=HELI.m,n=makeHeli();n.position.copy(o.position);n.rotation.copy(o.rotation);scene.remove(o);scene.add(n);HELI.m=n}
  if(HELIW&&!HELI&&(state==='play'||state==='brief'))spawnHeli();HELIW=0},e=>heliFail(e))).catch(e=>heliFail(e))}
function heliFail(e){console.warn('heli',e);HELIL=0;if(++HELIT<5)setTimeout(loadHeli,2000*HELIT)} /* إذا فشل التحميل منرجع نجرّب */
function spinHeli(g,dt){if(g.userData.ro)g.userData.ro.rotation.y+=dt*30;if(g.userData.tr)g.userData.tr.rotation.x+=dt*55}
function makeHeli(){if(HELIM){const g=HELIM.clone();g.userData={ro:g.getObjectByName('ROT'),tr:g.getObjectByName('TROT')};g.rotation.y=Math.PI/2;g.position.set(0,24,TWZ-40);return g}
 const g=new THREE.Group(),O=0x3f4a2f;bx(3.4,1.5,1.6,O,0,0,0,g);bx(1.3,1,1.5,0x9fc4d8,1.9,.1,0,g);cyl(.25,.12,4,O,-3.4,.3,0,g,8).rotation.z=Math.PI/2;bx(.2,1.2,.6,O,-5.2,.8,0,g);
 [-.8,.8].forEach(z=>{bx(3.6,.1,.12,0x222222,0,-1.15,z,g);[-1,1].forEach(x=>bx(.1,.5,.1,0x222222,x,-.9,z,g))});
 const ro=new THREE.Group();ro.position.y=1;bx(8,.06,.35,0x1c1c1c,0,0,0,ro);bx(.35,.06,8,0x1c1c1c,0,0,0,ro);g.add(ro);g.userData.ro=ro;g.rotation.y=Math.PI/2;g.position.set(0,24,TWZ-40);return g}
function towerWin(dt){const t=TW;if(!t.heli||t.done)return;t.ht+=dt;const h=t.heli,e=Math.min(1,t.ht/3);spinHeli(h,dt);
 h.position.set(t.pad.x,24-(24-2.1)*(1-(1-e)*(1-e)),TWZ+t.pad.z-40*(1-e));
 if(t.ht>3.6){t.done=true;H={time:MS.t,marks:[],found:true};win()}}
/* ===== الجيب العسكري (المرحلة 15 وبعدها): بتركبه، بتوجّه الجويستيك للمكان اللي بدك تروح عليه، بتدعس الأعداء وبتطخ وإنت سايق ===== */
let CAR=null;
function jeepModel(){const g=new THREE.Group(),Mb=new THREE.MeshLambertMaterial({map:camoTex}),Md=lam(0x2b2f22),Mk=lam(0x161616),Mt=new THREE.MeshLambertMaterial({map:tireTex}),body=new THREE.Group();g.add(body);
 const B=(w,h,d,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;(p||body).add(o);return o};
 B(1.9,.55,3.7,Mb,0,.75,0);B(1.85,.3,1.3,Mb,0,1.15,1.15);B(1.95,.12,.2,Md,0,.62,1.95);B(1.95,.12,.2,Md,0,.62,-1.9);
 [-.55,.55].forEach(x=>B(.45,.12,.08,lam(0xffe9a8),x,.95,1.86));
 B(1.7,.5,.06,lam(0x1a242a),0,1.35,.45).rotation.x=-.35;B(1.8,.06,.06,Md,0,1.6,.38);
 [-.9,.9].forEach(x=>{B(.07,1,.07,Mk,x,1.45,-.35);B(.07,1,.07,Mk,x,1.45,-1.3)});B(1.87,.07,.07,Mk,0,1.95,-.35);B(1.87,.07,.07,Mk,0,1.95,-1.3);B(.07,.07,1,Mk,-.9,1.95,-.82);B(.07,.07,1,Mk,.9,1.95,-.82);
 B(.62,.5,.62,Md,.45,1.15,-.25);B(.62,.5,.62,Md,-.45,1.15,-.25); /* كراسي */
 const sp=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.28,14),Mt);sp.rotation.x=Math.PI/2;sp.position.set(0,.95,-2.0);body.add(sp);
 /* رشاش عالقوس */
 B(.12,.12,1.1,Mk,0,2.12,-.3);B(.25,.22,.4,Mk,0,2.08,-.85);B(.08,.4,.08,Mk,0,1.98,-.75);
 const wh=[];for(const [x,z] of [[-.98,1.2],[.98,1.2],[-.98,-1.2],[.98,-1.2]]){const w=new THREE.Group();w.position.set(x,.42,z);g.add(w);const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.32,14),Mt);t.rotation.z=Math.PI/2;t.castShadow=true;w.add(t);
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.34,8),Md);hb.rotation.z=Math.PI/2;w.add(hb);wh.push(w)}
 g.userData={body,wh};return g}
/* الشاحنة الواقعية (URAL-4320، zhe_kan، CC BY 4.0): منحمّلها مرة وحدة، وبتاخد مكان الجيب لما توصل */
let TRUCK=null,TRUCKL=0;const TRUCK_FLIP=0;
function loadTruck(){if(TRUCK||TRUCKL)return;TRUCKL=1;fetch('vehicles/ural.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(!o.isMesh)return;o.geometry.computeVertexNormals();const a=o.material,map=a.map;if(map){map.encoding=THREE.LinearEncoding}
   o.material=new THREE.MeshLambertMaterial({map:map||null,color:a.color?a.color.clone():0xffffff,transparent:a.transparent,opacity:a.opacity,alphaTest:a.alphaTest||0,side:a.side});o.castShadow=true;o.receiveShadow=false});
  m.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new THREE.Vector3());
  const wrap=new THREE.Group(),inner=new THREE.Group();wrap.add(inner);inner.add(m);if(sz.x>sz.z)inner.rotation.y=Math.PI/2;inner.rotation.y+=TRUCK_FLIP;
  wrap.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(wrap);sz=bb.getSize(new THREE.Vector3());const k=6.6/sz.z;inner.scale.setScalar(k);
  wrap.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(wrap);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-bb.min.y,-c.z);
  TRUCK=wrap;if(CAR&&!CAR.truck)carSkin()},e=>{console.warn('truck',e);TRUCKL=0})).catch(e=>{console.warn('truck',e);TRUCKL=0})}
/* بدّل شكل الجيب بالشاحنة مع الحفاظ على مكانه واتجاهه */
function carSkin(){if(!CAR||!TRUCK)return;const o=CAR.m,t=TRUCK.clone();t.position.copy(o.position);t.rotation.y=o.rotation.y;t.userData={body:t.children[0],wh:[],truck:1};scene.remove(o);scene.add(t);CAR.m=t;CAR.truck=true}
function spawnCar(){loadTruck();const m=jeepModel();let x=0,z=26;for(let i=0;i<60;i++){const a=rnd(-14,14),b=rnd(20,30);if(free(a,b,2.4)&&!cov.some(o=>inside(o,a,b,2))){x=a;z=b;break}}
 m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);CAR={m,on:false,v:0,h:Math.PI,hp:160,st:0,rev:0};carSkin()}
function carClear(){if(CAR){scene.remove(CAR.m);if(CAR.on)engineStop()}CAR=null;sty('carB','display','none')}
const nearCar=()=>CAR&&!CAR.dead&&dd(P.position,CAR.m.position)<(CAR.truck?4.6:3.4)&&P.position.y<.1&&!P.userData.climb;
/* سهم بيدلّك عالشاحنة لحد ما تركبها أول مرة: فوقها إذا مبيّنة، وعطرف الشاشة إذا برّاها */
const VPT=document.createElement('div');VPT.id='vpt';document.body.appendChild(VPT);const VPV=new THREE.Vector3();
function vptTick(){const c=CAR,show=state==='play'&&c&&!c.dead&&!c.on&&!c.used&&!vehNow();if(!show){if(VPT.style.display!=='none')VPT.style.display='none';return}
 VPV.set(c.m.position.x,3.6+Math.sin(performance.now()/220)*.25,c.m.position.z).project(cam);const W_=innerWidth,H_=innerHeight,beh=VPV.z>1;let x=VPV.x,y=VPV.y;if(beh){x=-x;y=-y}
 const inside=!beh&&Math.abs(x)<.88&&Math.abs(y)<.82;VPT.style.display='flex';
 if(inside){VPT.className='in';VPT.innerHTML='<b>🚚</b><i>▼</i>';VPT.style.transform='translate('+((x+1)/2*W_)+'px,'+((1-y)/2*H_)+'px) translate(-50%,-100%)'}
 else{const k=Math.max(Math.abs(x)/.86,Math.abs(y)/.78),ex=x/k,ey=y/k,ang=Math.atan2(-ey,ex);VPT.className='out';
  VPT.innerHTML='<b>🚚</b><i style="transform:rotate('+ang+'rad)">➜</i>';VPT.style.transform='translate('+((ex+1)/2*W_)+'px,'+((1-ey)/2*H_)+'px) translate(-50%,-50%)'}}
function carUI(){vptTick();const on=state==='play'&&CAR&&!CAR.dead&&(CAR.on||nearCar());sty('carB','display',on?'block':'none');if(on)txt('carB',CAR.on?'🚶 انزل':'🚙 اركب')}
function carIn(){if(state!=='play'||!nearCar()||CAR.on)return;CAR.on=true;CAR.used=1;P.userData.st=1;setScope(false);engineStart('truck');engineVol(.08);SND.step();
 if(!carIn.hint){carIn.hint=1;if(tipOK('carIn.hint'))toast('🕹️ ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · ادعس الأعداء 💥')}}
function carOut(quiet){if(!CAR||!CAR.on)return;CAR.on=false;engineStop();const c=CAR.m.position,h=CAR.h;
 for(const [ox,oz] of [[1.9,0],[-1.9,0],[0,-3],[0,3],[2.6,2],[-2.6,-2]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.userData.st=0;P.visible=true;if(!quiet)SND.step();hud()}
$('mapB').addEventListener('pointerdown',e=>{e.preventDefault();startOpen()});
$('chopB').addEventListener('pointerdown',e=>{e.preventDefault();startChop()});$('fireB').addEventListener('pointerdown',e=>{e.preventDefault();lightFire()});
$('carB').addEventListener('pointerdown',e=>{e.preventDefault();CAR&&CAR.on?carOut():carIn()});
const _cp={x:0,y:0,z:0};
/* ===== قيادة يدوية كاملة: ⬆️ بنزين · ⬇️ فرامل وبعدين ورا · ⬅️➡️ دركسيون (بالنسبة للمركبة مش للكاميرا). الكاميرا بترجع لورا المركبة لحالها إلا إذا عم تسحبها ===== */
let CAMDT=0;function chase(h,dt,k){if(performance.now()-CAMDT<1600)return;const w=h-Math.PI,d=Math.atan2(Math.sin(w-camYaw),Math.cos(w-camYaw));camYaw+=d*Math.min(1,dt*(k||2.2))}
function manDrive(c,dt,mx,mz,o){const thr=-mz,str=Math.abs(mx)>.1?Math.sign(mx)*Math.min(1,Math.abs(mx)*1.35):0;let tv=0,r=o.coast;
 if(o.skid){if(thr<-.12&&c.v>7){if(!c.sk){c.sk=1;play('brake',.6*Math.min(1,c.v/14),rnd(.92,1.06))}}else if(c.v<3||thr>-.05)c.sk=0} /* صريخ فرامل لما توقف فجأة */
 if(thr>.12){tv=o.max*Math.min(1,thr);r=c.v<-.3?o.brk:o.acc}else if(thr<-.12){if(c.v>.5){tv=0;r=o.brk}else{tv=-o.rev*Math.min(1,-thr);r=o.acc}}
 c.v+=clamp(tv-c.v,-r*dt,r*dt);const k=o.inPlace?1:Math.max(o.min||0,clamp(Math.abs(c.v)/3,0,1));c.h-=str*o.turn*dt*k*(!o.inPlace&&c.v<-.2?-1:1);return thr}
const ALTB={u:0,d:0};function altIn(){return (ALTB.u||K.e?1:0)-(ALTB.d||K.q?1:0)}
const ALTC=document.createElement('div');ALTC.id='altC';ALTC.innerHTML='<button id="altU"><b>▲</b><small></small></button><button id="altD"><b>▼</b><small></small></button>';document.body.appendChild(ALTC);
for(const [id,k] of [['altU','u'],['altD','d']]){const b=$(id),on=v=>e=>{e.preventDefault();e.stopPropagation();ALTB[k]=v;b.classList.toggle('on',!!v)};b.addEventListener('pointerdown',on(1));b.addEventListener('pointerup',on(0));b.addEventListener('pointercancel',on(0));b.addEventListener('pointerleave',on(0))}
function altUI(){const hl=heliOn()&&!HELI.land,j=jetOn(),on=state==='play'&&(hl||j);ALTC.style.display=on?'flex':'none';if(!on){ALTB.u=ALTB.d=0;return}
 const t=j?[tl('أسرع','Faster'),tl('أبطأ','Slower')]:[tl('طلوع','Up'),tl('نزول','Down')];const sm=ALTC.querySelectorAll('small');if(sm[0].textContent!==t[0]){sm[0].textContent=t[0];sm[1].textContent=t[1];ALTC.querySelectorAll('b')[0].textContent=j?'⏩':'▲';ALTC.querySelectorAll('b')[1].textContent=j?'⏪':'▼'}}
/* اقتحام باب القاعدة بالشاحنة (أو الدبابة): إذا ضربته بسرعة بينكسر وبتطير درفاته، وإذا كنت بطيء بتخبط وبس */
function ramGate(c,np,fr,minV){if(!gate||gate.open||!cov.includes(gate.c))return;const fx=np.x+Math.sin(c.h)*Math.sign(c.v||1)*fr,fz=np.z+Math.cos(c.h)*Math.sign(c.v||1)*fr,g=gate.c;
 if(Math.abs(fx-g.x)>g.hx+.6||Math.abs(fz-g.z)>g.hz+.9)return;const v=Math.abs(c.v),need=minV||7;
 if(v>=need){openGate(true);gateWreck(Math.sin(c.h)*Math.sign(c.v),Math.cos(c.h)*Math.sign(c.v),Math.min(12,v*.8));if(breach){scene.remove(breach.m);breach=null}breachUI();MS.ram=1;
  for(const d of gate.doors){const w=d.h.getWorldPosition(new THREE.Vector3());spark(w.x,1.4,w.z,0x6b4a2a,14,7,1.5,1.4);spark(w.x,1,w.z,0x8a8a8a,8,6,1.2,1.1)}
  play('impact',.9,.6);SND.boom();shakeT=Math.max(shakeT||0,.45);buzz(120);c.v*=.55;c.hp-=minV?0:15;toast(tl('🚚💥 كسرت باب القاعدة! اقتحم','🚚💥 You smashed the gate! Storm in'))}
 else if(!(ramGate.t>performance.now())){ramGate.t=performance.now()+4000;play('impact',.6,.8);shakeT=Math.max(shakeT||0,.15);toast(tl('🚚 أسرع أكتر لتكسر الباب!','🚚 Hit it faster to break the gate!'))}}
function carDrive(dt,mx,mz){const c=CAR,m=c.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(c,dt,mx,mz,{max:16,rev:6,acc:8,brk:22,coast:3.5,turn:c.truck?2.6:3.1,min:.4,skid:1});chase(c.h,dt);
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(c.h)*c.v*dt;_cp.y=0;_cp.z=oz+Math.cos(c.h)*c.v*dt;ramGate(c,_cp,c.truck?3:2.2);push(_cp,c.truck?1.5:1.45);
 if(c.truck)for(const k of [2.4,-2.4]){const sx=Math.sin(c.h)*k,sz=Math.cos(c.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,1.4);_cp.x=q.x-sx;_cp.z=q.z-sz} /* الشاحنة طويلة: منفحص قدّامها ووراها كمان */
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz),want=Math.abs(c.v)*dt;
 if(want>.02&&moved<want*.45){c.st+=dt;c.v*=.85}else c.st=0;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=c.h;
 const U=m.userData;U.wh.forEach(w=>w.rotation.x+=c.v*dt/.42);
 U.body.rotation.x=clamp(-(c.v-(c.pv||0))/dt*.004,-.06,.06);U.body.position.y=Math.sin(performance.now()/70)*.012*Math.min(1,Math.abs(c.v)/6);c.pv=c.v;
 engineVol(.07+Math.min(.22,Math.abs(c.v)*.014),.78+Math.min(.55,Math.abs(c.v)*.034));
 /* المقاتل قاعد ورا الشوفير، وبيطخ وبيلف لحالو */
 P.visible=!c.truck; /* جوّا الكابينة ما بيبيّن */
 if(c.truck)P.position.set(m.position.x+Math.sin(c.h)*2,.9,m.position.z+Math.cos(c.h)*2); /* بالكابينة قدّام */
 else P.position.set(m.position.x-Math.sin(c.h)*.35,.62,m.position.z-Math.cos(c.h)*.35);
 /* الدعس */
 if(Math.abs(c.v)>4.5)for(const e of en){if(e.hp>0&&!e.wc&&e.g.position.y<.5&&dd(e.g.position,m.position)<(c.truck?2.9:2)){e.hp=0;e.lw=null;MS.run=(MS.run||0)+1;c.v*=.8;SND.flesh(1);spark(e.g.position.x,1,e.g.position.z,0x8a1c14,14,4,.5);shakeT=Math.max(shakeT,.2);
   const r=reqRows(mission)[0];if(goal(mission).t.includes('🚙')&&!r[0])toast('💥 '+Math.min(r[2],r[3])+'/'+r[3]+' · '+goal(mission).t)}}
 /* الألغام بتضرب الجيب */
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<1.7){boomAt(q.x,.4,q.z,true);c.hp-=55;c.v*=.3;scene.remove(q.g);mines.splice(i,1);toast('💣 الشاحنة داست على لغم!')}}
 if(c.hp<=0){c.dead=true;boomAt(m.position.x,1,m.position.z,true);carOut(true);hp-=25*armM();SND.hurt();scene.remove(m);toast('🔥 الشاحنة انفجرت! −25');hud()}}

/* ===== الحصان 🐎 (فصول الغابة والجبال، من المرحلة 21): Horse · MAXDESIGN-3D · CC BY 4.0 (sketchfab).
   بتركبه وبتركض أسرع من المشي بكتير، وبتطخ وانت راكب. الملف فيه كليب واحد 9.4 ثانية، منقصّ منه: وقوف، خبب (حلقة 0.77 ث)، وشبّة لما يدوس لغم.
   جسم الحصان بالملف الأصلي كان مكبّر 1000 مرة ومعكوس، وانصلّح قبل ما ينحط هون */
let HORSEM=null,HORSEL=0,HRS=null,HCLIP=null,COUR=null;
function loadHorse(cb){if(HORSEM){cb&&cb();return}if(HORSEL)return;HORSEL=1;fetch('vehicles/horse.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.isSkinnedMesh){o.material.skinning=true;o.material.needsUpdate=true}if(o.material.transparent){o.material.depthWrite=false;o.material.side=THREE.DoubleSide}}});
  const g=new THREE.Group(),inner=new THREE.Group();inner.add(m);inner.rotation.y=-Math.PI/2;inner.scale.setScalar(.0078);g.add(inner);
  const clip=gl.animations[0],sub=(n,a,b)=>THREE.AnimationUtils.subclip(clip,n,Math.round(a*30),Math.round(b*30),30),mix=new THREE.AnimationMixer(m);
  const A={idle:mix.clipAction(sub('idle',1.2,3.8)),run:mix.clipAction(sub('run',8.10,8.87)),rear:mix.clipAction(sub('rear',4.1,4.5))};HCLIP={run:A.run.getClip(),idle:A.idle.getClip()};
  A.idle.setLoop(THREE.LoopPingPong);A.rear.setLoop(THREE.LoopOnce);A.rear.clampWhenFinished=true;A.idle.play();A.run.play();A.run.setEffectiveWeight(0);
  /* القياسات: الحوافر عالأرض، وعضمة الضهر يلي بنقعد عليها */
  mix.update(0);g.updateMatrixWorld(true);const body=[];m.traverse(o=>{if(o.isSkinnedMesh)body.push(o)});const v=new THREE.Vector3();let y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(const o of body){const pa=o.geometry.attributes.position;for(let i=0;i<pa.count;i+=3){v.fromBufferAttribute(pa,i);o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z)}}
  inner.position.y=-y0;g.updateMatrixWorld(true);const zc=(z0+z1)/2-.15,want=new THREE.Vector3(0,(y1-y0)*.72,zc);let bone=null,bd=1e9;
  m.traverse(o=>{if(o.isBone){const w=o.getWorldPosition(new THREE.Vector3());const d=w.distanceTo(want);if(d<bd){bd=d;bone=o}}});
  const sad=new THREE.Group();bx(.56,.1,.7,0x5b3420,0,0,0,sad);bx(.62,.05,.76,0x8a1c14,0,-.07,0,sad);g.add(sad);
  g.userData={inner,mix,A,bone,sad,zc,h0:(y1-y0)*.72};HORSEM=g;cb&&cb()},e=>{console.warn('horse',e);HORSEL=0})).catch(e=>{console.warn('horse',e);HORSEL=0})}
/* الحركة حسب السرعة: وقوف ↔ خبب، والخبب بيسرع مع الحصان. والسرج والخيّال لاحقين عضمة الضهر */
const _hb=new THREE.Vector3();
function horseAnim(g,dt,v){const U=g.userData,run=Math.min(1,Math.abs(v)/2.5);U.A.run.setEffectiveWeight(run);U.A.idle.setEffectiveWeight(1-run);U.A.run.timeScale=.7+Math.min(1.4,Math.abs(v)/13*1.4);
 U.mix.update(dt);g.updateMatrixWorld(true);U.bone.getWorldPosition(_hb);g.worldToLocal(_hb);U.sad.position.set(0,_hb.y+.12,_hb.z);U.sad.rotation.x=0;return _hb}
function horseRear(g){const A=g.userData.A;A.rear.reset().setEffectiveWeight(1).play();A.rear.crossFadeFrom(A.idle,.15,false);setTimeout(()=>{A.idle.reset().play();A.idle.crossFadeFrom(A.rear,.4,false)},900)}
const horseOn=()=>!!(HRS&&HRS.on);
function spawnHorse(){loadHorse(()=>{if(!vehOK('horse',21)||HRS)return;const m=HORSEM;let x=8,z=24;for(let i=0;i<80;i++){const a=rnd(-22,22),b=rnd(16,32);if(free(a,b,2)&&!cov.some(o=>inside(o,a,b,1.8))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<6)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<7)){x=a;z=b;break}}
 m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);HRS={m,on:false,v:0,h:Math.PI,ph:0,st:0};horseAnim(m,0,0)})}
function horseClear(){courClear();raceClear();if(HRS)scene.remove(HRS.m);HRS=null;sty('horseB','display','none')}
const nearHorse=()=>HRS&&!HRS.on&&dd(P.position,HRS.m.position)<2.8&&P.position.y<.1&&!P.userData.climb&&!vehNow()&&!P.userData.swim;
/* ===== مهمة الخيل: رسول العدو 🏇 =====
   بمراحل الحصان، بعد 25 ثانية بيطلع رسول للعدو راكب حصان وبيهرب بلفّة كبيرة حوالين الخريطة لبرّا.
   الحقو بالحصان (أسرع منه) واقتلو قبل ما يهرب: 400 💵 و 5 🪙. فوقو سهم أحمر لتعرف وينو */
function courStart(){if(COUR||!HRS||!HORSEM||!HCLIP||MS.cour||state!=='play')return;MS.cour=1;
 const src=HORSEM.userData.inner.children[0],m=THREE.SkeletonUtils.clone(src),g=new THREE.Group(),inner=new THREE.Group();inner.add(m);inner.rotation.y=-Math.PI/2;inner.scale.copy(HORSEM.userData.inner.scale);inner.position.y=HORSEM.userData.inner.position.y;g.add(inner);
 m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=true;o.material=o.material.clone();o.material.color.multiplyScalar(.42)}});const mix=new THREE.AnimationMixer(m),run=mix.clipAction(HCLIP.run);run.play();
 const sad=new THREE.Group();bx(.56,.1,.7,0x2a2a2a,0,0,0,sad);bx(.62,.05,.76,0x111111,0,-.07,0,sad);g.add(sad);
 /* الطريق: من جنب القلعة، لفّة بنص قطر 42، وبعدين لبرّا الخريطة */
 const a0=rnd(0,6.28),dir=Math.random()<.5?1:-1,way=[];for(let i=0;i<=7;i++){const a=a0+dir*i*.85,r=i<7?rnd(36,44):70;way.push({x:Math.sin(a)*r,z:Math.cos(a)*r})}
 g.position.set(way[0].x,0,way[0].z);scene.add(g);
 const arrow=new THREE.Mesh(new THREE.ConeGeometry(.35,.7,4),new THREE.MeshBasicMaterial({color:0xff2a1a}));arrow.rotation.x=Math.PI;arrow.position.y=3.4;g.add(arrow);
 spawnEnemy('field');const e=en[en.length-1];e.courier=1;e.hp=6;e.spot=1;e.g.userData.ride=1;e.g.userData.st=1;
 COUR={g,mix,run,sad,arrow,e,way,wi:1,v:8,t:0};play('neigh',.6);
 toast(tl('🏇 رسول العدو هربان بالأخبار! الحقو بالحصان واقتلو قبل ما يطلع من الخريطة','🏇 An enemy courier is fleeing with the news! Chase him on the horse and take him down before he escapes'),5500)}
const _cb=new THREE.Vector3();
function courTick(e,dt){const c=COUR;if(!c||c.e!==e)return;const g=c.g,w=c.way[c.wi],vx=w.x-g.position.x,vz=w.z-g.position.z,l=Math.hypot(vx,vz);c.t+=dt;
 if(l<3){c.wi++;if(c.wi>=c.way.length){toast(tl('🏇 الرسول هرب! المرة الجاي أسرع','🏇 The courier escaped! Be faster next time'),3500);courClear(true);return}}
 const h=Math.atan2(vx,vz);g.rotation.y=h;g.position.x+=vx/l*c.v*dt;g.position.z+=vz/l*c.v*dt;
 c.run.timeScale=1.5;c.mix.update(dt);g.updateMatrixWorld(true);
 /* عضمة الضهر بالنسخة: نفس اسم العضمة بالأصل */
 if(!c.bone){const nm=HORSEM.userData.bone.name;g.traverse(o=>{if(o.isBone&&o.name===nm)c.bone=o})}
 if(c.bone){c.bone.getWorldPosition(_cb);g.worldToLocal(_cb);c.sad.position.set(0,_cb.y+.12,_cb.z)}
 const sn=Math.sin(h),cs=Math.cos(h),z=c.bone?_cb.z+.1:0,y=c.bone?_cb.y-.72:1;e.g.position.set(g.position.x+sn*z,y,g.position.z+cs*z);e.g.rotation.y=h;c.arrow.position.y=3.4+Math.sin(c.t*5)*.2;c.arrow.rotation.y+=dt*3;
 anim(e.g,dt,false)}
function courDie(e){if(!COUR||COUR.e!==e)return;e.g.userData.ride=0;cash+=400;gold+=5;MS.courK=1;play('record',.7);toast(tl('🏇 وقّعت الرسول! +400 💵 +5 🪙','🏇 Courier down! +400 💵 +5 🪙'),3500);
 const c=COUR;c.e=null;c.arrow.visible=false;c.run.timeScale=1;c.flee=6}
function courClear(esc){const c=COUR;if(!c)return;scene.remove(c.g);c.g.traverse(o=>{if(o.isMesh)o.material.dispose()});if(esc&&c.e){const i=en.indexOf(c.e);if(i>=0){scene.remove(c.e.g);en.splice(i,1)}}COUR=null}
/* الحصان بلا خيّال بيكمّل ركض كم ثانية وبيختفي */
function courIdle(dt){const c=COUR;if(!c)return;if(!c.e){c.flee-=dt;const g=c.g;g.position.x+=Math.sin(g.rotation.y)*7*dt;g.position.z+=Math.cos(g.rotation.y)*7*dt;c.mix.update(dt);if(c.flee<=0)courClear();return}
 if(c.e.hp<=0)return}
/* ===== سباق الحصان 🏁: أول ما تركب، بتطلع 6 بوابات أعلام. مرّ فيهن بالترتيب خلال 45 ثانية: 250 💵 و 3 🪙 ===== */
let RACE=null;
function raceStart(){if(RACE||MS.race||!HRS)return;MS.race=1;const g=[];let x=HRS.m.position.x,z=HRS.m.position.z,a=Math.atan2(-x,-z);
 for(let i=0;i<6;i++){let ok=null;for(let k=0;k<40&&!ok;k++){const b=a+rnd(-1.1,1.1),r=rnd(15,22),X=x+Math.sin(b)*r,Z=z+Math.cos(b)*r;if(Math.abs(X)<52&&Math.abs(Z)<52&&free(X,Z,2.5)&&!inFort({x:X,z:Z})){ok={x:X,z:Z,a:b}}}
  if(!ok)break;x=ok.x;z=ok.z;a=ok.a;g.push(ok)}
 if(g.length<4)return;RACE={g:g.map((q,i)=>{const m=new THREE.Group(),c=i===g.length-1?0xffd23a:0x3ad16b;cyl(.08,.08,3.2,0xeeeeee,-1.8,1.6,0,m);cyl(.08,.08,3.2,0xeeeeee,1.8,1.6,0,m);
  const ban=bx(3.7,.5,.06,c,0,3,0,m);ban.material=new THREE.MeshBasicMaterial({color:c});m.position.set(q.x,0,q.z);m.rotation.y=q.a+Math.PI/2;m.visible=i<2;m.scale.setScalar(i?0.8:1);scene.add(m);return{m,x:q.x,z:q.z}}),i:0,t:45,tt:0};
 toast(tl('🏁 سباق! مرّ بين الأعلام الخضر بالترتيب خلال 45 ثانية','🏁 Race! Ride through the green flags in order within 45 seconds'),4000)}
function raceTick(dt){const R=RACE;if(!R)return;R.t-=dt;const q=R.g[R.i];
 if(dd(P.position,q)<3.2&&horseOn()){scene.remove(q.m);R.i++;tone(880,1320,.12,.2,'sine');if(R.i>=R.g.length){cash+=250;gold+=3;MS.raceW=1;play('record',.7);toast(tl('🏁 خلصت السباق! +250 💵 +3 🪙','🏁 Race complete! +250 💵 +3 🪙'),3500);raceClear();return}
  R.g[R.i].m.visible=true;R.g[R.i].m.scale.setScalar(1);if(R.g[R.i+1])R.g[R.i+1].m.visible=true}
 if(R.t<=0){toast(tl('🏁 خلص وقت السباق','🏁 Race time is up'),2500);raceClear();return}
 if((R.tt-=dt)<=0){R.tt=.5;if(!(MS.t<4))toast('🏁 '+R.i+'/'+R.g.length+' · ⏱ '+Math.ceil(R.t),700)}}
function raceClear(){if(!RACE)return;for(const q of RACE.g)scene.remove(q.m);RACE=null}
function horseUI(){const on=state==='play'&&HRS&&(HRS.on||nearHorse());sty('horseB','display',on?'block':'none');if(on)txt('horseB',HRS.on?tl('🚶 انزل','🚶 Get off'):tl('🐎 اركب الحصان','🐎 Ride the horse'))}
function neigh(){if(play('neigh',.5*Math.max(.3,HRS?near(HRS.m.position):1),rnd(.95,1.05)))return;tone(520,820,.18,.05,'sawtooth');setTimeout(()=>tone(820,430,.35,.045,'sawtooth'),170)}
/* وقع الحوافر: لفّة صوت حقيقية، سرعتها وعلوّها مع سرعة الحصان */
let HOOF=null;function hoofTick(v){const on=!!(AC&&SFX.hooves&&HRS&&HRS.on&&Math.abs(v)>1.2&&state==='play');if(on&&!HOOF){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX.hooves;s.loop=true;g.gain.value=0;s.connect(g);g.connect(master);s.start();HOOF={s,g}}
 if(!HOOF)return;const k=on?Math.min(1,Math.abs(v)/13):0;HOOF.g.gain.setTargetAtTime(on?.25+.35*k:0,AC.currentTime,.08);HOOF.s.playbackRate.value=.75+.6*k;if(!on&&HOOF.off==null)HOOF.off=setTimeout(()=>{if(HOOF){try{HOOF.s.stop()}catch(e){}HOOF=null}},400);else if(on&&HOOF.off!=null){clearTimeout(HOOF.off);HOOF.off=null}}
function horseIn(){if(state!=='play'||!nearHorse())return;raceStart();HRS.on=true;P.userData.st=1;P.userData.ride=1;setScope(false);neigh();
 if(!horseIn.hint){horseIn.hint=1;if(tipOK('horseIn.hint'))toast(tl('🐎 ⬆️ ركض · ⬇️ وقوف ورجوع · ⬅️➡️ لف · فيك تطخ وانت راكب','🐎 ⬆️ gallop · ⬇️ stop & back up · ⬅️➡️ turn · you can shoot while riding'),5000)}}
function horseOut(quiet){if(HOOF)hoofTick(0);if(!HRS||!HRS.on)return;HRS.on=false;HRS.v=0;P.userData.ride=0;const c=HRS.m.position,h=HRS.h;
 for(const [ox,oz] of [[1.4,0],[-1.4,0],[0,-2.2],[0,2.2]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.userData.st=0;if(!quiet)SND.step();hud()}
function horseIdle(dt){if(HOOF&&(!HRS||!HRS.on))hoofTick(0);if(!HRS||HRS.on)return;HRS.v*=Math.max(0,1-dt*3);horseAnim(HRS.m,dt,HRS.v)}
function horseDrive(dt,mx,mz){const c=HRS,m=c.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(c,dt,mx,mz,{max:13,rev:3,acc:9,brk:20,coast:6,turn:3.8,min:.85});chase(c.h,dt);
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(c.h)*c.v*dt;_cp.y=0;_cp.z=oz+Math.cos(c.h)*c.v*dt;push(_cp,.75);
 for(const k of [1.1,-1.1]){const sx=Math.sin(c.h)*k,sz=Math.cos(c.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,.6);_cp.x=q.x-sx;_cp.z=q.z-sz}
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz);if(c.v*dt>.02&&moved<c.v*dt*.4)c.v*=.8;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=c.h;
 const oph=c.ph;c.ph+=dt*Math.abs(c.v);const hb=horseAnim(m,dt,c.v);
 hoofTick(c.v);if(!SFX.hooves&&Math.floor(oph/1.6)!==Math.floor(c.ph/1.6)&&Math.abs(c.v)>2){const v=near(m.position);tone(260,180,.04,.05*Math.max(.3,v),'square');setTimeout(()=>tone(230,160,.04,.04*Math.max(.3,v),'square'),70)}
 {const cs=Math.cos(c.h),sn=Math.sin(c.h);P.position.set(m.position.x+sn*(hb.z+.1),hb.y-(window.RY||.72),m.position.z+cs*(hb.z+.1))}if(shotT>.4)turn(P,c.h,8,dt);
 /* لغم تحت الحصان: بيوقعك */
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<1.4){boomAt(q.x,.4,q.z,true);scene.remove(q.g);mines.splice(i,1);horseOut(true);horseRear(m);hp-=20*armM();SND.hurt();neigh();toast(tl('💣 الحصان داس على لغم ووقّعك! −20','💣 The horse hit a mine and threw you off! −20'));hud();break}}}
$('horseB').addEventListener('pointerdown',e=>{e.preventDefault();horseOn()?horseOut():horseIn()});
/* ===== الطيارة الشراعية (المرحلة 31 وبعدها): برج إطلاق قرب البداية، تيارات هوا صاعدة بترفعك، وقنابل صامتة بتسقطها عالعدو ===== */
let GLD=null,GLDA=null;const THM=[],GBOMB=[];
function gliderOn(){return !!(GLD&&GLD.on)}
function gliderModel(){const g=new THREE.Group(),w=new THREE.Group();g.add(w);
 const tri=(a,b,c,col)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));ge.computeVertexNormals();const ms=new THREE.Mesh(ge,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));ms.castShadow=true;w.add(ms)};
 const N=[0,.15,2.1],L=[-4.6,-.05,-1.1],R=[4.6,-.05,-1.1],C=[0,.3,-.7],LM=[-2.3,.06,.5],RM=[2.3,.06,.5];
 tri(N,LM,C,0xff7a1a);tri(LM,L,C,0xfff2d8);tri(N,C,RM,0xff7a1a);tri(RM,C,R,0xfff2d8);
 const tube=(x1,y1,z1,x2,y2,z2,r)=>{const a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2),l=a.distanceTo(b),c=new THREE.Mesh(new THREE.CylinderGeometry(r||.035,r||.035,l,6),M_steel);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());w.add(c)};
 tube(0,.2,2.1,0,.3,-.9,.05);tube(-4.6,-.05,-1.1,4.6,-.05,-1.1,.03);tube(0,.25,.2,-.62,-.42,.5);tube(0,.25,.2,.62,-.42,.5);tube(-.66,-.42,.5,.66,-.42,.5,.04); /* مقبض التحكم: قدّام راس الطيّار، إيديه معلّقين فيه */
 tube(0,.25,.2,0,-.75,-.2,.02);tube(0,.25,.2,-4.6,-.05,-1.1,.012);tube(0,.25,.2,4.6,-.05,-1.1,.012);
 return g}
function launchTower(){const g=new THREE.Group(),wd=new THREE.MeshLambertMaterial({color:0x7a5534}),H=10;
 [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(([x,z])=>bx(.25,H,.25,wd,x,H/2,z,g));
 for(let y=2;y<H;y+=2.6){bx(3.1,.14,.14,wd,0,y,-1.4,g);bx(3.1,.14,.14,wd,0,y,1.4,g);bx(.14,.14,3.1,wd,-1.4,y,0,g);bx(.14,.14,3.1,wd,1.4,y,0,g)}
 bx(3.4,.25,3.4,wd,0,H,0,g);const rp=new THREE.Mesh(new THREE.BoxGeometry(2.2,.18,5),wd);rp.position.set(0,H-.8,3.9);rp.rotation.x=.32;rp.castShadow=true;g.add(rp);
 for(let y=.4;y<H;y+=.5)bx(1,.08,.08,wd,0,y,-1.55,g);[-.5,.5].forEach(x=>bx(.08,H,.08,wd,x,H/2,-1.55,g));
 bx(.06,3,.06,M_steel,1.4,H+1.5,1.4,g);const fl=new THREE.Mesh(new THREE.ConeGeometry(.35,1.1,4),new THREE.MeshLambertMaterial({color:0xff7a1a}));fl.rotation.z=Math.PI/2;fl.position.set(1.9,H+2.6,1.4);g.add(fl);
 return g}
function thermal(x,z,r){const g=new THREE.Group(),mt=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,depthWrite:false,fog:false}),pg=new THREE.PlaneGeometry(.22,.22),ps=[];
 for(let i=0;i<50;i++){const s=new THREE.Mesh(pg,mt);s.userData={a:Math.random()*6.28,rr:Math.random()*r*.8,y:Math.random()*40,sp:rnd(3,6)};g.add(s);ps.push(s)}
 const ring=new THREE.Mesh(new THREE.RingGeometry(r-.35,r,40),new THREE.MeshBasicMaterial({color:0xfff0a8,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
 g.position.set(x,0,z);scene.add(g);THM.push({x,z,r,g,ps})}
function spawnGlider(){if(GLD)return;let x=-18,z=32;for(let i=0;i<150;i++){const a=rnd(-30,30),b=rnd(22,38);if(Math.hypot(a-OPSX.x,b-OPSX.z)>13&&free(a,b,4)&&!cov.some(o=>inside(o,a,b,3.6))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<9)&&!(JET&&dd(JET.m.position,{x:a,z:b})<11)&&!(TANK&&dd(TANK.m.position,{x:a,z:b})<8)&&!(HRS&&dd(HRS.m.position,{x:a,z:b})<5)){x=a;z=b;break}}
 const bp=base?base.position:{x:0,z:-30},h=Math.atan2(bp.x-x,bp.z-z),tw=launchTower();tw.position.set(x,0,z);tw.rotation.y=h;scene.add(tw);
 const m=gliderModel();scene.add(m);GLD={m,tw,on:false,h,v:0,alt:0,tr:0,cd:0,home:{x,z,h}};gliderHome();
 /* تيارات الهوا: وحدة قدّام البرج، والباقي بأماكن مختلفة بالخريطة */
 const fx=Math.sin(h),fz=Math.cos(h);thermal(x+fx*24,z+fz*24,12);
 for(let k=0;k<2;k++){let tx=0,tz=0;for(let i=0;i<40;i++){const a=Math.random()*6.28,r=rnd(28,52);tx=Math.sin(a)*r;tz=Math.cos(a)*r;if(!THM.some(t=>Math.hypot(t.x-tx,t.z-tz)<24))break}thermal(tx,tz,11)}
 if(!GLDA){GLDA=new THREE.Mesh(new THREE.RingGeometry(2,2.4,32),new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));GLDA.rotation.x=-Math.PI/2}scene.add(GLDA);GLDA.visible=false}
function gliderHome(){const g=GLD;if(!g)return;const H=g.home,fx=Math.sin(H.h),fz=Math.cos(H.h);g.h=H.h;g.v=0;g.tr=0;g.m.position.set(H.x+fx*.4,12.3,H.z+fz*.4);g.m.rotation.set(0,H.h,0);g.m.visible=true}
function gliderClear(){if(GLD){scene.remove(GLD.m);scene.remove(GLD.tw)}GLD=null;THM.forEach(t=>scene.remove(t.g));THM.length=0;GBOMB.forEach(b=>scene.remove(b.m));GBOMB.length=0;if(GLDA){scene.remove(GLDA);GLDA.visible=false}sty('gldB','display','none')}
const nearGlider=()=>GLD&&!GLD.on&&dd(P.position,GLD.home)<4.2&&P.position.y<.1&&!P.userData.climb&&!vehNow()&&!P.userData.swim;
function gliderUI(){const on=state==='play'&&GLD&&(GLD.on||nearGlider());sty('gldB','display',on?'block':'none');if(on)txt('gldB',GLD.on?tl('🪂 اترك الطيارة','🪂 Let go'):tl('🪁 طير بالطيارة الشراعية','🪁 Fly the hang glider'))}
function gliderIn(){if(state!=='play'||!nearGlider())return;const g=GLD,H=g.home;g.on=true;g.v=12;g.alt=12.3;g.tr=0;g.h=H.h;g.cd=.5;g.lt=0;P.userData.st=0;setScope(false);P.visible=true;pjv=0;camYaw=H.h-Math.PI;
 if(!gliderIn.hint){gliderIn.hint=1;if(tipOK('gliderIn.hint'))toast(tl('🪁 ⬅️➡️ لف · ⬆️ غطس (سرعة ونزول) · ⬇️ ارفع المقدمة · 🌪️ الهوا الأبيض بيرفعك · زر النار بيسقط قنبلة عالدايرة الحمرا · العدو ما بينتبهلك من فوق','🪁 ⬅️➡️ turn · ⬆️ dive (speed, lose height) · ⬇️ pull up · 🌪️ white rising air lifts you · fire drops a bomb on the red ring · enemies don\'t notice you up high'),6500)}}
function gliderOut(quiet,chute){const g=GLD;if(!g||!g.on)return;g.on=false;if(GLDA)GLDA.visible=false;
 if(chute&&P.position.y>3){state='fall';vfall=0;SND.chute()}else{P.position.y=0;pjv=0;push(P.position,BODY);if(!quiet)SND.land()}
 P.rotation.x=P.rotation.z=0;if(P.userData.gun)P.userData.gun.visible=state!=='hunt';gliderHome();hud()}
function gliderFly(dt,mx,mz){const g=GLD,m=g.m,p=clamp(-mz,-1,1),b=Math.abs(mx)>.08?clamp(mx,-1,1):0;
 let tr=-b*2.1;const r=Math.hypot(m.position.x,m.position.z);if(r>MAPR+4){const want=Math.atan2(-m.position.x,-m.position.z),d=Math.atan2(Math.sin(want-g.h),Math.cos(want-g.h));tr=clamp(d*2,-1,1)*1.4}
 g.tr+=(tr-g.tr)*Math.min(1,dt*4);g.h+=g.tr*dt;chase(g.h,dt,2.4);
 const vt=13+p*(p>0?9:6);g.v+=(vt-g.v)*Math.min(1,dt*(p>0?1.3:.9));
 let vy=-1.25-Math.max(0,p)*4.5-Math.abs(g.tr)*.25+Math.max(0,-p)*Math.max(0,g.v-7)*.5;g.lift=0;
 for(const t of THM){const d=Math.hypot(m.position.x-t.x,m.position.z-t.z);if(d<t.r){const k=1-(d/t.r)*(d/t.r);vy+=7.5*k;g.lift=Math.max(g.lift,k)}}
 g.alt=Math.min(42,g.alt+vy*dt);m.position.x+=Math.sin(g.h)*g.v*dt;m.position.z+=Math.cos(g.h)*g.v*dt;m.position.y=g.alt;
 m.rotation.set(0,g.h,0);m.rotateZ(g.tr*.32);m.rotateX(p*.18);
 const fy=g.alt-2.05;P.position.set(m.position.x,Math.max(0,fy),m.position.z);P.rotation.y=g.h;
 if(g.lift>.2&&!g.lt){g.lt=1;if(tipOK('gldLift'))toast(tl('🌪️ هوا صاعد! لف جوّاته لتعلى','🌪️ Rising air! Circle inside it to climb'),2500)}
 /* اصطدام بحيط أو بناية: بتتكسر الطيارة وبتوقع */
 for(const o of cov){if(o.low)continue;if(fy<(o.h||5)+.3&&inside(o,m.position.x,m.position.z,.6)){boomAt(m.position.x,Math.max(.5,fy+1),m.position.z,false);hp-=12*armM();SND.hurt();toast(tl('💥 خبطت بالطيارة الشراعية! −12','💥 You crashed the glider! −12'));gliderOut(true);return}}
 if(fy<=0){const hard=g.v>17;if(hard){hp-=8*armM();SND.hurt();toast(tl('🪁 هبوط قاسي! −8 · المرة الجاية ارفع المقدمة ⬇️ قبل الأرض','🪁 Hard landing! −8 · pull up ⬇️ before the ground next time'),3000)}else toast(tl('🪁 هبطت بأمان · الطيارة رجعت عالبرج','🪁 Safe landing · the glider is back on the tower'),2200);gliderOut(hard);return}
 /* القنبلة: بتنزل قدّام شوي؛ الدايرة الحمرا بتورجيك وين رح تضرب */
 const ft=Math.sqrt(2*Math.max(.5,fy+1.2)/20),ax=m.position.x+Math.sin(g.h)*g.v*ft,az=m.position.z+Math.cos(g.h)*g.v*ft;
 if(GLDA){GLDA.visible=fy>3;GLDA.position.set(ax,.1,az);GLDA.material.opacity=g.cd<=0?.8:.3}
 g.cd-=dt;if((fb||K[' '])&&g.cd<=0&&fy>3){g.cd=1.3;const bm=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),new THREE.MeshPhongMaterial({color:0x2e3328}));bm.scale.z=1.7;bm.position.set(m.position.x,fy+1.2,m.position.z);scene.add(bm);
  GBOMB.push({m:bm,vx:Math.sin(g.h)*g.v,vz:Math.cos(g.h)*g.v,vy:0});tone(700,260,.35,.05,'sine')}}
function gliderTick(dt){for(let i=GBOMB.length-1;i>=0;i--){const b=GBOMB[i],q=b.m.position;b.vy-=20*dt;q.x+=b.vx*dt;q.z+=b.vz*dt;q.y+=b.vy*dt;b.m.lookAt(q.x+b.vx,q.y+b.vy,q.z+b.vz);
  let hit=q.y<=.3;if(!hit)for(const o of cov)if(!o.low&&q.y<(o.h||5)&&inside(o,q.x,q.z,0)){hit=true;break}
  if(hit){scene.remove(b.m);GBOMB.splice(i,1);const p={x:q.x,y:Math.max(.5,q.y),z:q.z};airBlast(p,true,{hb:1});tkArea(p.x,p.z,2.6)}}
 for(const t of THM)for(const s of t.ps){const u=s.userData;u.y+=u.sp*dt;u.a+=dt*1.2;if(u.y>40)u.y=0;s.position.set(Math.sin(u.a)*u.rr,u.y,Math.cos(u.a)*u.rr);s.quaternion.copy(cam.quaternion)}}
{const b=document.createElement('button');b.id='gldB';b.style.display='none';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!GLD)return;gliderOn()?gliderOut(false,true):gliderIn()})}
/* ===== الهليكوبتر (المرحلة 17 وبعدها): بتركبها، بتطير فوق الخريطة، بتطخ من الجو، وبتنزل وين ما بدك قرب مواقع العدو ===== */
let HELI=null;const HELI_ALT=13;
function spawnHeli(){if(!HELIM){HELIW=1;loadHeli();return} /* ما منحط الهليكوبتر المربّعة: منستنّى موديل الكوبرا الحقيقي */
 let x=-12,z=28;for(let i=0;i<120;i++){const a=rnd(-26,26),b=rnd(16,34);if(free(a,b,4.5)&&!cov.some(o=>inside(o,a,b,4))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)){x=a;z=b;break}}
 const m=makeHeli();m.position.set(x,1.25,z);m.rotation.set(0,Math.PI-Math.PI/2,0);scene.add(m);HELI={m,on:false,alt:0,h:Math.PI,v:0,hp:220,land:0,dead:false}}
function heliClear(){HELIW=0;if(HELI){scene.remove(HELI.m);if(HELI.on){engineStop();if(LOCKM)LOCKM.visible=false}}HELI=null;sty('heliB','display','none')}
const heliOn=()=>!!(HELI&&HELI.on);
const nearHeli=()=>HELI&&!HELI.dead&&!HELI.on&&dd(P.position,HELI.m.position)<4.5&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!P.userData.swim;
function heliUI(){const on=state==='play'&&HELI&&!HELI.dead&&(HELI.on||nearHeli());sty('heliB','display',on?'block':'none');if(on)txt('heliB',HELI.on?(HELI.land?'⏬ عم تنزل...':'🛬 انزل هون'):'🚁 اركب الهليكوبتر')}
function heliIn(){if(!nearHeli())return;const h=HELI;h.on=true;h.land=0;h.altT=HELI_ALT;P.userData.st=0;setScope(false);P.visible=false;engineStart('heli');engineVol(.12);
 if(!heliIn.hint){heliIn.hint=1;if(tipOK('heliIn.hint'))toast('🚁 الجويستيك: ⬆️ لقدّام ⬇️ لورا ⬅️➡️ لف · ⬆️⬇️ الارتفاع بالزرّين · زر النار بيطخ عالأعداء تحت · «انزل هون» لتنزل')}}
{const b=document.createElement('button');b.id='trnB';b.style.display='none';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const T=TRN;if(!T||state!=='play')return;
 if(T.drive){T.drive=0;engineStop()}else{T.drive=1;T.plant=0;engineStart('train');toast(tl('🚆 إنت السائق! ⬇️ اسحب الجويستيك لتحت للفرامل، ⬆️ لقدّام للسرعة','🚆 You are driving! Pull the joystick ⬇️ to brake, ⬆️ to speed up'),4000)}})}
$('heliB').addEventListener('pointerdown',e=>{e.preventDefault();if(!HELI||HELI.dead)return;if(HELI.on){if(!HELI.land&&HELI.alt>0)HELI.land=1}else heliIn()});
function heliOut(quiet){const h=HELI;if(!h||!h.on)return;h.on=false;if(LOCKM)LOCKM.visible=false;h.land=0;engineStop();const c=h.m.position;P.visible=true;
 for(const [ox,oz] of [[3.2,0],[-3.2,0],[0,3.2],[0,-3.2],[4.5,4.5],[-4.5,-4.5]]){const x=c.x+ox,z=c.z+oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;if(!quiet)SND.land();hud()}
function heliFly(dt,mx,mz){const h=HELI,m=h.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 if(h.land){h.v*=Math.max(0,1-dt*3);h.alt=Math.max(0,h.alt-dt*6);
  if(h.alt<=0){const q={x:m.position.x,y:0,z:m.position.z};push(q,2.4);m.position.x=q.x;m.position.z=q.z;heliOut()}}
 else{if(h.altT==null)h.altT=HELI_ALT;h.altT=clamp(h.altT+altIn()*dt*7,4,32);h.alt+=clamp(h.altT-h.alt,-dt*6,dt*6); /* الارتفاع بزرّين طلوع/نزول */
  if(h.alt>2.5){manDrive(h,dt,mx,mz,{max:15,rev:6,acc:9,brk:14,coast:4,turn:1.9,inPlace:true});chase(h.h,dt,1.8)}else h.v*=Math.max(0,1-dt*1.8)}
 m.position.x+=Math.sin(h.h)*h.v*dt;m.position.z+=Math.cos(h.h)*h.v*dt;{const r=Math.hypot(m.position.x,m.position.z),R=MAPR+10;if(r>R){m.position.x*=R/r;m.position.z*=R/r}}
 m.position.y=h.alt+1.25;m.rotation.set(0,h.h-Math.PI/2,-clamp(h.v/15,-.5,1)*.16); /* بتميل لقدّام وهي ماشية */
 spinHeli(m,dt);engineVol(.1+h.v*.012,.92+Math.abs(h.v)*.012+Math.abs(h.alt-(h.altT||h.alt))*.01);P.position.set(m.position.x,h.alt+.3,m.position.z);
 /* صواريخ الهليكوبتر: بتقفل عالهدف (حتى مقر العدو ورا السور) وبتطلق صاروخين كل شوي */
 h.rc=(h.rc||0)-dt;{const t=!h.land&&h.alt>2.5?heliTarget():null;lockMark(t&&t.o?t:null,dt);
  if(t&&(fb||K[' '])&&h.rc<=0){h.rc=1;h.wing=-(h.wing||1);play('missile',.6,rnd(1.02,1.12));
   [h.wing,-h.wing].forEach((w,k)=>setTimeout(()=>{if(!heliOn())return;const sx=Math.cos(h.h)*w*1.3,sz=-Math.sin(h.h)*w*1.3,f={x:m.position.x+Math.sin(h.h)*1.8+sx,y:m.position.y-.6,z:m.position.z+Math.cos(h.h)*1.8+sz};
    fireMissile(f,t,true);const q=MIS[MIS.length-1];q.hb=1;q.v=55;q.d=new THREE.Vector3(Math.sin(h.h),-.15,Math.cos(h.h)).normalize()},k*120))}}
 if(h.hp<=0&&!h.dead){h.dead=true;boomAt(m.position.x,m.position.y,m.position.z,true);heliOut(true);hp-=30*armM();SND.hurt();scene.remove(m);toast('🔥 الهليكوبتر انضربت ووقعت! −30');hud()}}
/* ===== المرحلة 18 وبعدها: طيارة F-14 (Muhamad Mirza Arrafi) بتركبها وبتطلق صواريخ، وهليكوبترات عدو سودا (DevPoly3D)، كلهن CC BY 4.0 ===== */
let JETM=null,EHM=null,JET=null,UFOM=null;const EH=[],MIS=[];
function loadVeh(url,cb){fetch(url).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;glbLambert(m);m.updateMatrixWorld(true);cb(m)},e=>console.warn(url,e))).catch(e=>console.warn(url,e))}
function fitVeh(m,len,rotY,axis){const w=new THREE.Group(),inner=new THREE.Group();w.add(inner);inner.add(m);inner.rotation.y=rotY;w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);
 inner.scale.setScalar(len/bb.getSize(new THREE.Vector3())[axis||'x']);w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);const c=bb.getCenter(new THREE.Vector3());inner.position.set(-c.x,-bb.min.y,-c.z);w.traverse(o=>{if(o.isMesh)o.castShadow=true});return w}
function loadAir(){if(curTh==='moon'&&!UFOM&&!loadAir.u){loadAir.u=1;loadVeh('vehicles/ufo.glb',m=>{UFOM=fitVeh(m,9,0,'x');UFOM.traverse(o=>{if(o.isMesh)o.material.emissive&&o.material.emissive.setHex(0x0c2a10)});
  if(curTh==='moon')EH.forEach(h=>{if(h.hp>0&&!h.m.userData.ufo){const n=ehModel();n.position.copy(h.m.position);n.rotation.copy(h.m.rotation);scene.remove(h.m);scene.add(n);h.m=n;h.glb=1}})})}
 if(!JETM&&!loadAir.j){loadAir.j=1;loadVeh('vehicles/f14.glb',m=>{JETM=fitVeh(m,14,Math.PI);if(state!=='menu'&&vehOK('jet',18)&&!JET)spawnJet()})} /* مقدمة الطيارة على -x، منلفّها لتصير على +x */
 if(!EHM&&!loadAir.h){loadAir.h=1;loadVeh('vehicles/cobra2.glb',m=>{const ms=[];m.traverse(o=>{if(o.isMesh&&/KEEP_/.test(o.name))ms.push(o)});if(ms.length){const bb=new THREE.Box3();ms.forEach(o=>bb.expandByObject(o));const p=new THREE.Group();p.name='ROT';bb.getCenter(p.position);m.add(p);m.updateMatrixWorld(true);ms.forEach(o=>p.attach(o))}
  EHM=fitVeh(m,10,Math.PI/2,'x');EH.forEach(h=>{if(!h.glb&&h.hp>0){const n=ehModel();n.position.copy(h.m.position);n.rotation.copy(h.m.rotation);scene.remove(h.m);scene.add(n);h.m=n;h.glb=1}})})}}
const jetOn=()=>!!(JET&&JET.on);
function spawnJet(){if(!JETM)return;let x=20,z=30;for(let i=0;i<150;i++){const a=rnd(-34,34),b=rnd(14,40);if(free(a,b,8)&&!cov.some(o=>inside(o,a,b,7))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<10)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<11)){x=a;z=b;break}}
 const m=JETM.clone();m.position.set(x,0,z);m.rotation.set(0,0,0);scene.add(m);JET={m,on:false,h:Math.PI/2,v:0,alt:0,cd:0,hp:160,away:0,home:{x,z}}}
function jetClear(){if(LOCKM)LOCKM.visible=false;if(JET){scene.remove(JET.m);if(JET.on){engineStop();P.visible=true}}JET=null;sty('jetB','display','none');MIS.forEach(q=>scene.remove(q.m));MIS.length=0;EH.forEach(h=>scene.remove(h.m));EH.length=0}
const nearJet=()=>JET&&!JET.on&&!JET.away&&dd(P.position,JET.m.position)<7&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!P.userData.swim;
function jetUI(){const on=state==='play'&&JET&&(JET.on||nearJet());sty('jetB','display',on?'block':'none');if(on)txt('jetB',JET.on?'🪂 اقفز بالمظلة':'✈️ اركب الـ F-14')}
$('jetB').addEventListener('pointerdown',e=>{e.preventDefault();if(!JET)return;if(JET.on)jetEject();else jetIn()});
function jetIn(){if(!nearJet())return;JET.on=true;JET.v=0;JET.alt=0;JET.up=0;JET.spT=30;JET.h=JET.m.rotation.y+Math.PI/2;P.userData.st=0;setScope(false);P.visible=false;engineStart('jet');engineVol(.2);
 if(!jetIn.hint){jetIn.hint=1;if(tipOK('jetIn.hint'))toast('✈️ الجويستيك: ⬆️ طلوع ⬇️ نزول ⬅️➡️ لف · ⏩⏪ السرعة · زر النار بيطلق صواريخ عالأهداف · «اقفز» بتنزل بالمظلة')}}
function jetEject(){const J=JET;if(!J||!J.on)return;J.on=false;if(LOCKM)LOCKM.visible=false;J.away=6;engineStop();const r=Math.hypot(J.m.position.x,J.m.position.z),R=MAPR-12,k=r>R?R/r:1;
 P.position.set(J.m.position.x*k,Math.max(14,J.alt),J.m.position.z*k);P.visible=true;P.rotation.y=J.h;state='fall';vfall=0;SND.chute();sty('jetB','display','none');hud()}
function jetGround(){const J=JET;if(!J||!J.on)return;J.on=false;if(LOCKM)LOCKM.visible=false;engineStop();const r=Math.hypot(J.m.position.x,J.m.position.z),R=MAPR-12,k=r>R?R/r:1;P.position.set(J.m.position.x*k,0,J.m.position.z*k);push(P.position,BODY);P.visible=true;
 J.m.position.set(J.home.x,0,J.home.z);J.m.rotation.set(0,0,0);J.alt=J.v=0}
/* إشارة القفل: مربّع أحمر حوالين الهدف اللي رح تروح عليه الصواريخ */
let LOCKM=null;
function lockMark(t,dt){if(!LOCKM){const g=new THREE.Group(),mt=new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.95,depthTest:false,depthWrite:false,fog:false});
  for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.z=i*Math.PI/2;g.add(a);const b1=new THREE.Mesh(new THREE.PlaneGeometry(.9,.18),mt);b1.position.set(1.05,1.4,0);a.add(b1);const b2=new THREE.Mesh(new THREE.PlaneGeometry(.18,.9),mt);b2.position.set(1.4,1.05,0);a.add(b2)}
  const dot=new THREE.Mesh(new THREE.RingGeometry(.22,.34,20),mt);g.add(dot);g.renderOrder=999;g.traverse(o=>o.renderOrder=999);g.visible=false;scene.add(g);LOCKM=g}
 const g=LOCKM;if(!t||!jetOn()&&!heliOn()){g.visible=false;g.userData.o=null;return}const o=t.o,x=o.m?o.m.position.x:o.g?o.g.position.x:t.x,y=o.m?o.m.position.y:o.g?o.g.position.y+1:t.y,z=o.m?o.m.position.z:o.g?o.g.position.z:t.z;
 if(g.userData.o!==o){g.userData.o=o;g.userData.k=0;if(state==='play')tone(1500,1500,.05,.05,'square')}g.userData.k=Math.min(1,(g.userData.k||0)+dt*3);
 g.visible=true;g.position.set(x,y,z);g.quaternion.copy(cam.quaternion);const d=cam.position.distanceTo(g.position);g.scale.setScalar(Math.max(1,d*.028)*(1.6-.6*g.userData.k))}
const heliFwd=q=>{const p=HELI.m.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;return (dx*Math.sin(HELI.h)+dz*Math.cos(HELI.h))/d>.5};
const heliGun=()=>{const p=HELI.m.position;return{x:p.x+Math.sin(HELI.h)*3.4,y:p.y-1.6,z:p.z+Math.cos(HELI.h)*3.4}}; /* رشاش تحت مقدّمة الهليكوبتر */
function heliTarget(){const H=HELI,p=H.m.position,fx=Math.sin(H.h),fz=Math.cos(H.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>70||d<3)return;const fw=(dx*fx+dz*fz)/d;if(fw<.45)return;const sc=d*Math.pow(2.2-fw,2)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,.8)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.6)});turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.8)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1.1)});
 if(base&&base.hp>0)cand(base.position.x,2,base.position.z,BASET,.55);
 return best||{x:p.x+fx*40,y:0,z:p.z+fz*40}}
const BASET={m:null,g:null};
function jetTarget(){const J=JET,p=J.m.position,fx=Math.sin(J.h),fz=Math.cos(J.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>140||d<5)return;const fw=(dx*fx+dz*fz)/d;if(fw<.25)return;const sc=d*Math.pow(2.2-fw,2)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,.8)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.55)});turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.9)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1.1)});
 return best||{x:p.x+fx*90,y:Math.max(0,p.y-12),z:p.z+fz*90}}
function fireMissile(from,tg,team){const m=new THREE.Group();cyl(.12,.12,1.3,0xdddddd,0,0,0,m).rotation.x=Math.PI/2;cyl(.001,.12,.35,0xaa2222,0,0,.8,m).rotation.x=Math.PI/2;m.position.set(from.x,from.y,from.z);scene.add(m);
 MIS.push({m,tg,team,t:team?5:3.5,v:team?78:40,d:null});SND.shot(2,.6)}
function missileTick(dt){for(let i=MIS.length-1;i>=0;i--){const q=MIS[i],p=q.m.position,o=q.tg.o;q.t-=dt;
 const tx=o&&o.m?o.m.position.x:o&&o.g?o.g.position.x:q.tg.x,ty=o&&o.m?o.m.position.y:o&&o.g?o.g.position.y+1:q.tg.y,tz=o&&o.m?o.m.position.z:o&&o.g?o.g.position.z:q.tg.z;
 const dx=tx-p.x,dy=ty-p.y,dz=tz-p.z,d=Math.hypot(dx,dy,dz)||1;
 if(q.team&&q.d){/* صاروخ موجّه: بيلف تدريجياً لجهة الهدف (ما بيقفز فجأة) */const k=Math.min(1,dt*(q.t<4.6?7:2.5));q.d.x+=(dx/d-q.d.x)*k;q.d.y+=(dy/d-q.d.y)*k;q.d.z+=(dz/d-q.d.z)*k;q.d.normalize();q.v=Math.min(110,q.v+dt*40)}
 const dir=q.team&&q.d?q.d:{x:dx/d,y:dy/d,z:dz/d},st=Math.min(d,q.v*dt);p.x+=dir.x*st;p.y+=dir.y*st;p.z+=dir.z*st;q.m.lookAt(p.x+dir.x,p.y+dir.y,p.z+dir.z);
 if(Math.random()<.7)spark(p.x,p.y,p.z,0xcccccc,1,.5,.5);
 if(q.tk&&p.y<FH+.5&&dd(p,q.o0)>3){let o=null;for(let k=1;k<=6&&!o;k++){const f=k/6,x=p.x-dir.x*st*(1-f),z=p.z-dir.z*st*(1-f);o=cov.find(c=>!c.low&&inside(c,x,z,.1));if(o){p.x=x;p.z=z}}if(o){scene.remove(q.m);MIS.splice(i,1);
  if(o===gate.c&&!gate.open){openGate(true);gateWreck(dir.x,dir.z,11);MS.ram=1;if(breach){scene.remove(breach.m);breach=null}breachUI();toast(tl('💥 القذيفة كسرت باب القاعدة! اقتحم','💥 The shell smashed the gate! Storm in'),3000)}else if(o.fort)fortBreach(p);else tkSmash(o);
  tkArea(p.x,p.z,2.6);airBlast(p,true);continue}}
 if(d<(q.team?2.2:1.2)||q.t<=0||p.y<=.2){scene.remove(q.m);MIS.splice(i,1);if(q.tk)tkArea(p.x,p.z,2.6);airBlast(p,q.team,q)}}}
function airBlast(p,team,q){boomAt(p.x,Math.max(.6,p.y),p.z,true);if(!team){if(jetOn()&&Math.hypot(p.x-JET.m.position.x,p.z-JET.m.position.z)<5&&Math.abs(p.y-JET.m.position.y)<5)JET.hp-=35;else if(!jetOn()&&dd(P.position,p)<3&&p.y<4){hp-=14*armM();SND.hurt()}return}
 if(p.y<5)nxBlast(p.x,p.z,6,40*dmgM());for(const e of en)if(e.hp>0&&dd(e.g.position,p)<6&&p.y<5){e.hp-=40*dmgM();e.lw=4;e.ld=dd(P.position,e.g.position)}
 for(const c of camps)if(!c.down&&dd(c,p)<6.5&&p.y<5)c.hp-=110;if(base.hp>0&&Math.abs(p.x-base.position.x)<6&&Math.abs(p.z-base.position.z)<6&&p.y<6){base.hp-=q&&q.hb?110:q&&q.air?15:60;if(q&&q.hb&&base.hp<=0&&!MS.hbase){MS.hbase=1;toast(tl('🚁💥 دمّرت مقر العدو من الجو!','🚁💥 You destroyed the enemy HQ from the air!'),3000)}}for(const t of turrets)if(!t.down&&dd(t,p)<5)t.hp-=80;
 for(const h of EH)if(h.hp>0&&Math.hypot(p.x-h.m.position.x,p.z-h.m.position.z)<6&&Math.abs(p.y-h.m.position.y)<6)h.hp-=60;
 for(const r of RIBS)if(r.hp>0&&dd(r.m.position,p)<5)r.hp-=45;if(SHIP&&!SHIP.down&&inShip(p.x,p.z,3))SHIP.hp-=50;
 if(!jetOn()&&dd(P.position,p)<2.5&&p.y<3){hp-=12*armM();SND.hurt()}}
function jetFly(dt,mx,mz){const J=JET,m=J.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 if(J.spT==null)J.spT=30;J.spT=clamp(J.spT+altIn()*dt*12,16,45);const hard=J.up&&Math.abs(mx)>.55,vt=hard?Math.min(J.spT,24):J.spT; /* بالدورة الحادة بتخفّف سرعتها لحالها لتلف بمساحة أصغر */
 J.v+=clamp(vt-J.v,-dt*(hard?14:8),dt*(J.v<10?9:6));let turnR=0,pit=0;
 if(!J.up){if(J.v>13){J.alt+=dt*9;pit=.5;if(J.alt>=12)J.up=1}} /* الإقلاع لحالو، بعدين التحكم كلّه إلك */
 else{pit=Math.abs(mz)>.12?-mz:0;J.alt=clamp(J.alt+pit*dt*12,8,70)}
 const r=Math.hypot(m.position.x,m.position.z);if(r>MAPR+55){const want=Math.atan2(-m.position.x,-m.position.z),d=Math.atan2(Math.sin(want-J.h),Math.cos(want-J.h));turnR=clamp(d*2,-1,1)*1.25}
 else if(J.alt>4&&Math.abs(mx)>.08){const k=Math.sign(mx)*Math.pow(Math.min(1,Math.abs(mx)),.8);turnR=-k*2.4}J.tr=(J.tr||0)+(turnR-(J.tr||0))*Math.min(1,dt*6);turnR=J.tr;J.h+=turnR*dt;if(J.up)chase(J.h,dt,3.2)
 m.position.x+=Math.sin(J.h)*J.v*dt;m.position.z+=Math.cos(J.h)*J.v*dt;m.position.y=J.alt;m.rotation.set(0,J.h-Math.PI/2,0);m.rotateX(-turnR*.42);m.rotateZ(pit*.25);
 engineVol(.14+J.v*.006,.8+J.v*.009);P.position.set(m.position.x,J.alt+.3,m.position.z);
 J.cd-=dt;const t=jetTarget();lockMark(t.o?t:null,dt);
 if((fb||K[' '])&&J.cd<=0&&J.alt>6){J.cd=.6;J.wing=-(J.wing||1);play('missile',.7,rnd(.93,1.08)); /* صاروخين موجّهين من الجناحين */
  [J.wing,-J.wing].forEach((w,k)=>setTimeout(()=>{if(!jetOn())return;const sx=Math.cos(J.h)*w*2.6,sz=-Math.sin(J.h)*w*2.6,f={x:m.position.x+Math.sin(J.h)*3+sx,y:J.alt-.8,z:m.position.z+Math.cos(J.h)*3+sz};
   fireMissile(f,t,true);const q=MIS[MIS.length-1];q.d=new THREE.Vector3(Math.sin(J.h),-.08,Math.cos(J.h)).normalize()},k*110))}
 if(J.hp<=0){toast('🔥 الطيارة انضربت! اقفز…');J.hp=160;jetEject();hp-=25*armM();SND.hurt();boomAt(m.position.x,m.position.y,m.position.z,true)}}
function jetTick(dt){const J=JET;if(!J||J.on)return;if(J.away>0){J.away-=dt;const m=J.m;m.visible=J.away>0;m.position.x+=Math.sin(J.h)*30*dt;m.position.z+=Math.cos(J.h)*30*dt;m.position.y+=dt*4;m.rotation.set(0,J.h-Math.PI/2,0);
 if(J.away<=0){J.away=-14}}else if(J.away<0){J.away+=dt;if(J.away>=0){J.away=0;const m=J.m;m.visible=true;m.position.set(J.home.x,0,J.home.z);m.rotation.set(0,0,0);J.alt=J.v=0;J.hp=160;toast('✈️ طيارة F-14 جديدة رجعت عالأرض')}}}
/* الهليكوبترات العدوة: بتلف حواليك وبتطخ رشاش وصواريخ؛ فيك تسقطها بالرصاص من الأرض أو بصواريخ الطيارة */
function ehModel(){if(curTh==='moon'&&UFOM){const g=UFOM.clone();g.userData={ro:g.children[0],ufo:1};return g}if(EHM){const g=EHM.clone();g.userData={ro:g.getObjectByName('ROT')};return g}const g=makeHeli();g.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshLambertMaterial({color:0x1d232c})});return g}
function spawnEH(n){for(let i=0;i<n;i++){const a=i*Math.PI+rnd(-.5,.5),m=ehModel();m.position.set(Math.sin(a)*60,14,Math.cos(a)*60);scene.add(m);EH.push({m,hp:140,a,cd:rnd(2,4),mc:rnd(6,9),glb:!!EHM,fall:0,vy:0})}}
function ehTick(dt){for(let i=EH.length-1;i>=0;i--){const h=EH[i],m=h.m;
 if(h.hp<=0){if(!h.fall){h.fall=1;MS.ehk=(MS.ehk||0)+1;cash+=100;toast(m.userData.ufo?'🛸 أسقطت صحن طاير! +100 💵':'🚁 أسقطت هليكوبتر عدو! +100 💵');boomAt(m.position.x,m.position.y,m.position.z,true)}
  h.vy-=12*dt;m.position.y+=h.vy*dt;m.rotation.y+=dt*5;if(Math.random()<.6)spark(m.position.x,m.position.y+1,m.position.z,0x333333,2,1,.8);if(m.position.y<=.5){boomAt(m.position.x,.8,m.position.z,true);scene.remove(m);EH.splice(i,1)}continue}
 if(m.userData.ro)m.userData.ro.rotation.y+=dt*(m.userData.ufo?2.5:28);
 const pp=jetOn()?JET.m.position:P.position;h.a+=dt*.22;const R=jetOn()?30:24,tx=pp.x+Math.sin(h.a)*R,tz=pp.z+Math.cos(h.a)*R,ty=jetOn()?Math.max(12,JET.alt-2):13;
 const dx=tx-m.position.x,dz=tz-m.position.z,d=Math.hypot(dx,dz)||1,sp=Math.min(d,(jetOn()?20:10)*dt);m.position.x+=dx/d*sp;m.position.z+=dz/d*sp;m.position.y+=(ty-m.position.y)*Math.min(1,dt);
 const face=Math.atan2(pp.x-m.position.x,pp.z-m.position.z);m.rotation.set(0,face-Math.PI/2,0);m.rotateZ(-.12);
 if(state!=='play'&&state!=='fall'&&state!=='drop')continue;const dist=Math.hypot(pp.x-m.position.x,pp.z-m.position.z);
 h.cd-=dt;if(h.cd<=0&&dist<48){h.cd=jetOn()?rnd(1.4,2.2):rnd(2.2,3.4);if(jetOn()){if(Math.random()<.35)fireMissile({x:m.position.x,y:m.position.y-1,z:m.position.z},{x:pp.x,y:pp.y,z:pp.z,o:JET},false)}
  else for(let k=0;k<3;k++)setTimeout(()=>{if(h.hp<=0||state!=='play')return;const q=m.position,ax=P.position.x-q.x,az=P.position.z-q.z,l=Math.hypot(ax,az)||1;shoot({x:q.x,y:q.y-1.4,z:q.z},ax/l,az/l,false,1,.05,null,-(q.y-.4)/l*34);bul[bul.length-1].pd=4;bul[bul.length-1].t=2},k*120)}
 h.mc-=dt;if(h.mc<=0&&!jetOn()&&dist<45&&state==='play'){h.mc=rnd(10,14);fireMissile({x:m.position.x,y:m.position.y-1,z:m.position.z},{x:P.position.x,y:.5,z:P.position.z},false);toast('⚠️ صاروخ جاي عليك! تحرّك')}}}
const nearEH=()=>{let b=null,bd=34;for(const h of EH){if(h.hp<=0)continue;const d=dd(h.m.position,P.position);if(d<bd){bd=d;b=h}}return b};
/* ===== المرحلة 19 وبعدها: دبابة T-72 (Muhamad Mirza Arrafi، CC BY 4.0): بطيئة وقوية، مدفع بيهد الأبراج والمخازن، والرصاص ما بيأثّر فيها كتير ===== */
let TANKM=null,TANK=null;const tankOn=()=>!!(TANK&&TANK.on);
function loadTank(){if(TANKM||loadTank.l)return;loadTank.l=1;loadVeh('vehicles/t72.glb',m=>{TANKM=fitVeh(m,8.5,Math.PI,'z');if(state!=='menu'&&vehOK('tank',19)&&!TANK)spawnTank()})} /* مقدمة الدبابة على -z، منلفّها لتصير +z */
function spawnTank(){if(!TANKM)return;let x=-20,z=30;for(let i=0;i<150;i++){const a=rnd(-30,30),b=rnd(14,38);if(free(a,b,5)&&!cov.some(o=>inside(o,a,b,4.5))&&!(CAR&&dd(CAR.m.position,{x:a,z:b})<8)&&!(HELI&&dd(HELI.m.position,{x:a,z:b})<9)&&!(JET&&dd(JET.m.position,{x:a,z:b})<11)){x=a;z=b;break}}
 const m=TANKM.clone();m.position.set(x,0,z);m.rotation.y=Math.PI;scene.add(m);TANK={m,on:false,h:Math.PI,v:0,hp:420,cd:0,st:0,rev:0,dead:false}}
function tankClear(){if(TANK){scene.remove(TANK.m);if(TANK.on){engineStop();P.visible=true}}TANK=null;sty('tankB','display','none')}
const nearTank=()=>TANK&&!TANK.dead&&!TANK.on&&dd(P.position,TANK.m.position)<5.5&&P.position.y<.1&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!P.userData.swim;
function tankUI(){const on=state==='play'&&TANK&&!TANK.dead&&(TANK.on||nearTank());sty('tankB','display',on?'block':'none');if(on)txt('tankB',TANK.on?'🚶 انزل من الدبابة':'🛡️ اركب الدبابة')}
$('tankB').addEventListener('pointerdown',e=>{e.preventDefault();if(!TANK||TANK.dead)return;if(TANK.on)tankOut();else tankIn()});
function tankIn(){if(!nearTank())return;TANK.on=true;P.userData.st=0;setScope(false);P.visible=false;engineStart('tank');engineVol(.18);
 if(!tankIn.hint){tankIn.hint=1;if(tipOK('tankIn.hint'))toast('🛡️ ⬆️ لقدّام · ⬇️ لورا · ⬅️➡️ بتلف بمحلها · زر النار = قذيفة مدفع (كل 2 ثانية) · بتهد الأبراج والمخازن')}}
function tankOut(quiet){const T=TANK;if(!T||!T.on)return;T.on=false;engineStop();const c=T.m.position,h=T.h;
 for(const [ox,oz] of [[3,0],[-3,0],[0,-5.5],[0,5.5],[3.5,3],[-3.5,-3]]){const x=c.x+Math.cos(h)*ox+Math.sin(h)*oz,z=c.z-Math.sin(h)*ox+Math.cos(h)*oz;if(!cov.some(o=>inside(o,x,z,BODY))){P.position.set(x,0,z);break}}
 P.position.y=0;pjv=0;P.visible=true;if(!quiet)SND.step();hud()}
function tankTarget(){const T=TANK,p=T.m.position,fx=Math.sin(T.h),fz=Math.cos(T.h);let best=null,bs=1e9;
 const cand=(x,y,z,o,w)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d>48||d<2)return;const fw=(dx*fx+dz*fz)/d;if(fw<.55)return;const sc=d*(1+(1-fw)*4)*w;if(sc<bs){bs=sc;best={x,y,z,o}}};
 turrets.forEach(t=>{if(!t.down)cand(t.x,t.y,t.z,t,.6)});camps.forEach(c=>{if(!c.down)cand(c.x,1,c.z,c,.7)});en.forEach(e=>{if(e.hp>0)cand(e.g.position.x,e.g.position.y+1,e.g.position.z,e,1)});
 if(base.hp>0)cand(base.position.x,1.5,base.position.z,null,gate.open?.8:1.1);if(!gate.open)cand(gate.c.x,1.4,gate.c.z,null,.75);EH.forEach(h=>{if(h.hp>0)cand(h.m.position.x,h.m.position.y,h.m.position.z,h,1.2)});
 return best||{x:p.x+fx*35,y:1,z:p.z+fz*35}}
function tankDrive(dt,mx,mz){const T=TANK,m=T.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(T,dt,mx,mz,{max:8,rev:4,acc:5,brk:10,coast:5,turn:2.2,inPlace:true});chase(T.h,dt,1.6); /* الدبابة بتلف بمحلها */
 const ox=m.position.x,oz=m.position.z;_cp.x=ox+Math.sin(T.h)*T.v*dt;_cp.y=0;_cp.z=oz+Math.cos(T.h)*T.v*dt;ramGate(T,_cp,3.4,5);tkPlow(T,_cp);push(_cp,2);
 for(const k of [3,-3]){const sx=Math.sin(T.h)*k,sz=Math.cos(T.h)*k,q={x:_cp.x+sx,y:0,z:_cp.z+sz};push(q,1.8);_cp.x=q.x-sx;_cp.z=q.z-sz}
 const moved=Math.hypot(_cp.x-ox,_cp.z-oz),want=Math.abs(T.v)*dt;if(want>.02&&moved<want*.4){T.st+=dt;T.v*=.9}else T.st=0;
 m.position.x=_cp.x;m.position.z=_cp.z;m.rotation.y=T.h;m.position.y=Math.abs(T.v)>.5?Math.sin(performance.now()/55)*.025:0;
 engineVol(.12+Math.abs(T.v)*.02,.82+Math.abs(T.v)*.05);P.position.set(m.position.x,1.6,m.position.z);
 if(Math.abs(T.v)>2)for(const e of en){if(e.hp>0&&!e.wc&&e.g.position.y<.5&&dd(e.g.position,m.position)<3.2){e.hp=0;e.lw=null;SND.flesh(1);spark(e.g.position.x,1,e.g.position.z,0x8a1c14,14,4,.5)}}
 for(let i=mines.length-1;i>=0;i--){const q=mines[i];if(Math.hypot(m.position.x-q.x,m.position.z-q.z)<2.6){boomAt(q.x,.4,q.z,true);T.hp-=40;scene.remove(q.g);mines.splice(i,1);toast('💣 الدبابة داست على لغم!')}}
 T.cd-=dt;if((fb||K[' '])&&T.cd<=0){T.cd=2;play('cannon',.95,rnd(.94,1.04));const t=tankTarget(),fx=Math.sin(T.h),fz=Math.cos(T.h);T.h+=0;
  const mp={x:m.position.x+fx*5.2,y:2.2,z:m.position.z+fz*5.2};boomAt(mp.x,mp.y,mp.z,false);shakeT=Math.max(shakeT,.35);fireMissile(mp,t,true);MIS[MIS.length-1].v=75;MIS[MIS.length-1].tk=1;MIS[MIS.length-1].o0={x:mp.x,z:mp.z};MIS[MIS.length-1].m.scale.setScalar(.8)}
 if(T.hp<=0){T.dead=true;boomAt(m.position.x,1.5,m.position.z,true);tankOut(true);hp-=30*armM();SND.hurt();m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.setHex(0x222222)}});toast('🔥 الدبابة انضربت وخربت! −30');hud()}}
/* ===== المرحلة 20: معركة البحر — زورق سريع (wallstreetgoat)، زوارق عدو RIB (PVE-visp)، بارجة (-X-ScornGames)، طيارة PBY (manilov.ap)؛ كلهن CC BY 4.0 ===== */
let SEAM={},BOAT=null,SHIP=null;const RIBS=[];const boatOn=()=>!!(BOAT&&BOAT.on);
const SHIPX=86,SHIPZ=-12,inShip=(x,z,r)=>Math.abs(x-SHIPX)<3.6+(r||0)&&Math.abs(z-SHIPZ)<17+(r||0);
const seaOK=p=>seaAt(p)&&p.x<95&&p.z<95&&!inShip(p.x,p.z,1);
function loadSea(){if(loadSea.l)return;loadSea.l=1;const done=()=>{if(state!=='menu'&&lvl().naval&&mission<=LV.length)seaSpawn()};
 loadVeh('vehicles/speedboat.glb',m=>{SEAM.boat=fitVeh(m,7,0,'z');done()});loadVeh('vehicles/rib.glb',m=>{SEAM.rib=fitVeh(m,8,Math.PI/2,'z');done()});
 loadVeh('vehicles/warship.glb',m=>{SEAM.ship=fitVeh(m,36,Math.PI/2,'z');done()});loadVeh('vehicles/pby.glb',m=>{SEAM.pby=fitVeh(m,24,0,'x');done()})}
function seaSpawn(){
 if(!BOAT&&SEAM.boat){const m=SEAM.boat.clone();m.position.set(59,-.35,30);scene.add(m);BOAT={m,on:false,h:Math.PI/2,v:0,hp:200,dead:false};m.rotation.y=BOAT.h}
 if(!SHIP&&SEAM.ship){const m=SEAM.ship.clone();m.position.set(SHIPX,-2.2,SHIPZ);scene.add(m);SHIP={m,hp:300,max:300,cd:5,down:false,t:0,q:4}}
 if(!RIBS.length&&SEAM.rib&&!seaSpawn.r){seaSpawn.r=1;[[75,-50],[75,40],[20,75]].forEach(([x,z],i)=>{const m=SEAM.rib.clone();m.position.set(x,-.45,z);scene.add(m);const tg=new THREE.Mesh(INTEL,new THREE.MeshBasicMaterial({color:0xff3b30,fog:false})),ws=m.scale.x||1;tg.scale.setScalar(6/ws);tg.position.y=6/ws;m.add(tg);RIBS.push({m,hp:45,wp:i*2,cd:rnd(1,3),h:0,sink:0,tg})})}
 if(SEAM.pby&&!seaSpawn.p){seaSpawn.p=1;const m=SEAM.pby.clone();m.position.set(76,-.6,-48);m.rotation.y=.9;scene.add(m);RIBS.deco=m}}
function seaClear(){if(BOAT){scene.remove(BOAT.m);if(BOAT.on){engineStop();P.visible=true}}BOAT=null;if(SHIP)scene.remove(SHIP.m);SHIP=null;RIBS.forEach(r=>scene.remove(r.m));if(RIBS.deco)scene.remove(RIBS.deco);RIBS.deco=null;RIBS.length=0;seaSpawn.r=seaSpawn.p=0;sty('boatB','display','none')}
const nearBoat=()=>BOAT&&!BOAT.dead&&!BOAT.on&&dd(P.position,BOAT.m.position)<6.5&&!P.userData.climb&&!(CAR&&CAR.on)&&!heliOn()&&!jetOn()&&!tankOn();
function boatUI(){const on=state==='play'&&BOAT&&!BOAT.dead&&(BOAT.on||nearBoat());sty('boatB','display',on?'block':'none');if(on)txt('boatB',BOAT.on?'🚶 انزل من الزورق':'🚤 اركب الزورق')}
$('boatB').addEventListener('pointerdown',e=>{e.preventDefault();if(!BOAT||BOAT.dead)return;if(BOAT.on)boatOut();else boatIn()});
function boatIn(){if(!nearBoat())return;BOAT.on=true;P.userData.st=1;P.userData.swim=false;P.userData.gun.visible=true;setScope(false);engineStart('boat');engineVol(.12);
 if(!boatIn.hint){boatIn.hint=1;if(tipOK('boatIn.hint'))toast('🚤 ⬆️ بنزين · ⬇️ فرامل ورجوع · ⬅️➡️ دركسيون · فيك تطخ وإنت سايق · دمّر زوارق العدو والبارجة')}}
function boatOut(quiet){const B=BOAT;if(!B||!B.on)return;B.on=false;B.v=0;engineStop();P.userData.st=0;const c=B.m.position;let best=null,bd=1e9;
 for(let a=0;a<6.28;a+=.4)for(const r of [3,5,8]){const q={x:c.x+Math.sin(a)*r,z:c.z+Math.cos(a)*r};if(!seaAt(q)&&!cov.some(o=>inside(o,q.x,q.z,BODY))){const d=r;if(d<bd){bd=d;best=q}}}
 if(best)P.position.set(best.x,0,best.z);else P.position.set(c.x-2,0,c.z);P.position.y=0;pjv=0;if(!quiet)SND.step();hud()}
function boatDrive(dt,mx,mz){const B=BOAT,m=B.m,cc=Math.cos(camYaw),sn=Math.sin(camYaw),wx=mx*cc+mz*sn,wz=mz*cc-mx*sn,l=Math.min(1,Math.hypot(wx,wz));
 manDrive(B,dt,mx,mz,{max:17,rev:4,acc:6,brk:10,coast:2.5,turn:1.9,min:.3});chase(B.h,dt,1.8);
 const q={x:m.position.x+Math.sin(B.h)*B.v*dt,z:m.position.z+Math.cos(B.h)*B.v*dt};if(seaOK(q)){m.position.x=q.x;m.position.z=q.z}else B.v*=-.3;
 const t=performance.now()/1000;m.position.y=-.35+Math.sin(t*2.2)*.06;m.rotation.set(-Math.min(.12,B.v*.008),B.h,Math.sin(t*1.7)*.04);
 if(B.v>3&&Math.random()<.6){const bx=m.position.x-Math.sin(B.h)*3.3,bz=m.position.z-Math.cos(B.h)*3.3;spark(bx,.15,bz,0xe8f6ff,3,2,.5,.7)}
 engineVol(.08+Math.abs(B.v)*.012,.78+Math.abs(B.v)*.03);P.position.set(m.position.x-Math.sin(B.h)*.6,.25+m.position.y+.35,m.position.z-Math.cos(B.h)*.6);P.userData.st=1;
 for(const r of RIBS)if(r.hp>0&&dd(r.m.position,m.position)<5&&B.v>8){r.hp-=20;B.v*=-.4;B.hp-=15;boomAt((r.m.position.x+m.position.x)/2,.6,(r.m.position.z+m.position.z)/2,false)}
 if(B.hp<=0){B.dead=true;boomAt(m.position.x,.8,m.position.z,true);boatOut(true);hp-=20*armM();SND.hurt();scene.remove(m);toast('🔥 الزورق انفجر! −20 · كمّل سباحة');hud()}}
const RIBWP=[[78,-58],[78,-25],[78,15],[78,55],[60,76],[20,76],[-20,76],[-55,76]];
function seaTick(dt){const t=performance.now()/1000,pp=P.position;
 if(BOAT&&!BOAT.on&&!BOAT.dead){BOAT.m.position.y=-.35+Math.sin(t*2)*.05}
 if(RIBS.deco)RIBS.deco.position.y=-.6+Math.sin(t*1.3)*.08;
 for(let i=RIBS.length-1;i>=0;i--){const r=RIBS[i],m=r.m;
  if(r.hp<=0){if(!r.sink){r.sink=1;if(r.tg)r.tg.visible=false;MS.ribk=(MS.ribk||0)+1;cash+=60;boomAt(m.position.x,.8,m.position.z,true);toast('🚤 غرّقت زورق عدو! +60 💵')}m.position.y-=dt*.8;m.rotation.z+=dt*.3;if(m.position.y<-4){scene.remove(m);RIBS.splice(i,1)}continue}
  const dP=dd(m.position,pp),chase=dP<38&&state==='play';let tx,tz;
  if(chase){const a=Math.atan2(m.position.x-pp.x,m.position.z-pp.z)+dt*.4;tx=pp.x+Math.sin(a)*13;tz=pp.z+Math.cos(a)*13}else{/* الطريق رايح جاي عالبحر (مش لفّة): من آخر نقطة ما في بحر لأول نقطة، فكانت الزوارق تنزلق لبرّا الخريطة */
   if(!r.dir)r.dir=1;if(Math.hypot(m.position.x,m.position.z)>104||m.position.x<-62){let bi=0,bd=1e9;RIBWP.forEach((w,k)=>{const d=Math.hypot(w[0]-m.position.x,w[1]-m.position.z);if(d<bd){bd=d;bi=k}});r.wp=bi}
   r.wp=clamp(r.wp,0,RIBWP.length-1);const w=RIBWP[r.wp];tx=w[0];tz=w[1];if(Math.hypot(tx-m.position.x,tz-m.position.z)<4){if(r.wp+r.dir<0||r.wp+r.dir>=RIBWP.length)r.dir=-r.dir;r.wp+=r.dir}}
  const want=Math.atan2(tx-m.position.x,tz-m.position.z),d=Math.atan2(Math.sin(want-r.h),Math.cos(want-r.h));r.h+=clamp(d,-1,1)*1.6*dt;
  const q={x:m.position.x+Math.sin(r.h)*10*dt,z:m.position.z+Math.cos(r.h)*10*dt};if(seaOK(q)&&Math.hypot(q.x,q.z)<106&&q.x>-64&&!(BOAT&&dd(q,BOAT.m.position)<4)){m.position.x=q.x;m.position.z=q.z}else r.h+=dt*2;
  m.position.y=-.45+Math.sin(t*2+i)*.06;m.rotation.set(0,r.h,Math.sin(t*1.6+i)*.05);if(Math.random()<.4)spark(m.position.x-Math.sin(r.h)*3.5,.15,m.position.z-Math.cos(r.h)*3.5,0xe8f6ff,2,1.5,.4,.7);
  r.cd-=dt;if(r.cd<=0&&dP<34&&state==='play'){r.cd=rnd(1.8,2.8);for(let k=0;k<3;k++)setTimeout(()=>{if(r.hp<=0||state!=='play')return;const ax=P.position.x-m.position.x,az=P.position.z-m.position.z,l=Math.hypot(ax,az)||1;shoot({x:m.position.x,y:0,z:m.position.z},ax/l,az/l,false,1,.07,null,0);bul[bul.length-1].pd=3;bul[bul.length-1].t=1.4},k*130)}}
 if(SHIP&&!SHIP.down){const S=SHIP;S.m.position.y=-2.2+Math.sin(t*.8)*.1;S.m.rotation.z=Math.sin(t*.6)*.015;
  if(S.hp<=0){S.down=true;MS.ship=1;cash+=200;toast('🚢 البارجة غرقت! +200 💵');for(let k=0;k<5;k++)setTimeout(()=>boomAt(SHIPX+rnd(-2,2),3,SHIPZ+rnd(-14,14),true),k*350)}
  else{const q=Math.ceil(S.hp/S.max*4);if(q<S.q){S.q=q;toast('🚢 البارجة: '+Math.round(S.hp/S.max*100)+'%')}
   S.cd-=dt;const dS=Math.hypot(pp.x-SHIPX,pp.z-SHIPZ);if(S.cd<=0&&dS<85&&state==='play'){S.cd=rnd(3.5,5);fireMissile({x:SHIPX-2.5,y:5,z:SHIPZ+rnd(-10,10)},{x:pp.x+rnd(-2.5,2.5),y:.3,z:pp.z+rnd(-2.5,2.5)},false);MIS[MIS.length-1].v=34;if(!seaTick.w){seaTick.w=1;toast('⚠️ البارجة عم تقصفك! ضل تتحرّك')}}}}
 else if(SHIP&&SHIP.down&&SHIP.m.position.y>-9){SHIP.m.position.y-=dt*.7;SHIP.m.rotation.z+=dt*.02}}
/* ===== المهمات ===== */
/* ===== المرحلة 100: القمر ===== */
const EARTH_DIR=new THREE.Vector3(-.5,.34,-.8).normalize();
function earthTex(){const c=document.createElement('canvas'),W=512,H=256;c.width=W;c.height=H;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1d4f9a');gr.addColorStop(.5,'#1e63b8');gr.addColorStop(1,'#1d4f9a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 let s=11;const R=()=>(s=Math.imul(s,1103515245)+12345>>>0)/4294967296;
 const blob=(x,y,r,col)=>{g.fillStyle=col;for(let i=0;i<26;i++){const a=R()*6.28,d=R()*r;g.beginPath();g.ellipse((x+Math.cos(a)*d+W)%W,y+Math.sin(a)*d*.7,r*(.25+R()*.35),r*(.18+R()*.3),R()*3,0,6.28);g.fill()}};
 [[90,80,40],[120,150,34],[250,70,46],[270,150,30],[300,110,26],[400,90,50],[430,170,26],[470,60,22]].forEach(([x,y,r],i)=>{blob(x,y,r,i%3?'#3f7a35':'#5c8a3a');blob(x+8,y+4,r*.5,i%2?'#8a7a4a':'#6f8f3e')});
 g.fillStyle='#f4f8ff';g.fillRect(0,0,W,14);g.fillRect(0,H-16,W,16);
 for(let i=0;i<90;i++){g.fillStyle='rgba(255,255,255,'+(.25+R()*.45)+')';g.beginPath();g.ellipse(R()*W,20+R()*(H-40),10+R()*34,2+R()*5,R()*.6-.3,0,6.28);g.fill()}
 return new THREE.CanvasTexture(c)}
BUILD.moon=B=>{const g=B.g;outcrops(B,10,'rockground',0xa8a8ae);
 const n=1500,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const y=.04+Math.random()*.96,a=Math.random()*6.283,r=Math.sqrt(1-y*y);pos[i*3]=Math.cos(a)*r*260;pos[i*3+1]=y*260;pos[i*3+2]=Math.sin(a)*r*260}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));g.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:1.7,sizeAttenuation:false,fog:false})));
 const E=new THREE.Group();E.position.copy(EARTH_DIR).multiplyScalar(240);g.add(E);
 const earth=new THREE.Mesh(new THREE.SphereGeometry(26,40,24),new THREE.MeshLambertMaterial({map:earthTex(),fog:false,emissive:0x0a1430}));earth.rotation.z=.4;E.add(earth);
 E.add(new THREE.Mesh(new THREE.SphereGeometry(28.5,40,24),new THREE.MeshBasicMaterial({color:0x5aa8ff,transparent:true,opacity:.18,side:THREE.BackSide,fog:false,depthWrite:false})));
 const cm=new THREE.MeshLambertMaterial({map:ttex('moon',1,1),color:0xb4b4ba}),cd=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28,depthWrite:false});
 for(let i=0;i<16;i++){const p=findAt(4,68,68);if(!p)continue;const r=rnd(1.6,4.2),ring=new THREE.Mesh(new THREE.TorusGeometry(r,r*.22,6,22),cm);ring.rotation.x=Math.PI/2;ring.scale.z=.45;ring.position.set(p[0],.05,p[1]);g.add(ring);
  const d=new THREE.Mesh(new THREE.CircleGeometry(r*.95,20),cd);d.rotation.x=-Math.PI/2;d.position.set(p[0],.04,p[1]);g.add(d)}
 loadVeh('vehicles/ufo.glb',m=>{const w=fitVeh(m,48,0,'x');w.position.set(0,58,-110);g.add(w);B.ms=w;
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(3,14,58,24,1,true),new THREE.MeshBasicMaterial({color:0x7dff5a,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(0,29,-110);g.add(beam)});
 loadVeh('vehicles/scitower.glb',m=>{const t=fitVeh(m,34,0,'y');[[-92,-78,.4],[94,-82,-.5],[-98,46,2.2],[96,50,-2.4],[-30,-104,0],[34,-106,.8]].forEach(([x,z,r])=>{const c=t.clone();c.position.set(x,0,z);c.rotation.y=r;g.add(c)})});
 B.up=dt=>{earth.rotation.y+=dt*.03;if(B.ms)B.ms.rotation.y+=dt*.12}};
/* ملكة الفضائيين: تمثال طاير بمحل الزعيم، بتطلق حلقات ليزر */
let QUEENM=null;function loadQueen(cb){if(QUEENM)return cb();(loadQueen.q=loadQueen.q||[]).push(cb);if(loadQueen.l)return;loadQueen.l=1;
 loadVeh('vehicles/queen.glb',m=>{QUEENM=fitVeh(m,3.1,0,'y');QUEENM.traverse(o=>{if(o.isMesh)o.userData.q=1});loadQueen.q.forEach(f=>f());loadQueen.q=[]})}
function makeQueen(e){e.queen=1;e.hp=Math.round(e.hp*1.4);e.qcd=6;e.qt=0;loadQueen(()=>{if(!en.includes(e))return;const q=QUEENM.clone();q.position.y=.9;e.g.add(q);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(1.1,.06,6,32),new THREE.MeshBasicMaterial({color:0x7dff5a,transparent:true,opacity:.75}));halo.rotation.x=Math.PI/2;halo.position.y=.15;halo.userData.q=1;q.add(halo);e.qm=q;e.qh=halo})}
function queenTick(dt){for(const e of en){if(!e.queen||!e.qm)continue;e.qt+=dt;e.g.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.q)o.visible=false});
 e.qm.position.y=.9+Math.sin(e.qt*2)*.25;e.qh.rotation.z+=dt*2;e.qh.scale.setScalar(1+Math.sin(e.qt*5)*.08);const p=e.g.position;
 if(e.hp<=0){if(!e.qd){e.qd=1;boomAt(p.x,2,p.z,true);spark(p.x,2.5,p.z,0x7dff5a,40,8,1.2,.4);toast(tl('👑 ملكة الفضائيين انهزمت!','👑 The Alien Queen is defeated!'))}continue}
 if(state!=='play')continue;e.qcd-=dt;if(e.qcd<=0&&dd(p,P.position)<45){e.qcd=rnd(5.5,7.5);spark(p.x,2.2,p.z,0x7dff5a,20,5,.6,.3);
  if(!queenTick.w){queenTick.w=1;toast(tl('👑 الملكة بتطلق حلقة ليزر! ابعد أو اقفز','👑 The Queen fires a laser ring! Move away or jump'))}
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2+e.qt;shoot({x:p.x,y:1.4,z:p.z},Math.sin(a),Math.cos(a),false,1,0);const b=bul[bul.length-1];b.pd=5;b.t=2.4}}}}
/* ===== مشهد النهاية: الروبوت بيقعد على كرسي، رجل على رجل، بيتطلّع عالأرض وبيضحك ===== */
let ENDC=null,END=null;
function loadEnd(){if(ENDC||loadEnd.l)return;loadEnd.l=1;fetch('end.json?v=1').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(js=>{ENDC={};for(const k in js)ENDC[k]=THREE.AnimationClip.parse(js[k])}).catch(e=>{console.warn('end',e);loadEnd.l=0})}
function makeChair(){const g=new THREE.Group(),Md=new THREE.MeshLambertMaterial({color:0x26303c}),Mg=new THREE.MeshLambertMaterial({color:0xd9a73a,emissive:0x2a1a00}),Mb=new THREE.MeshBasicMaterial({color:0x3ab8ff});
 const a=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 a(new THREE.CylinderGeometry(.42,.48,.05,24),Md,0,.025,0);a(new THREE.CylinderGeometry(.07,.16,.4,12),Mg,0,.22,0);a(new THREE.BoxGeometry(.72,.1,.66),Md,0,.45,0);
 const bk=a(new THREE.BoxGeometry(.72,.6,.1),Md,0,.78,-.34);bk.rotation.x=-.15;[-.4,.4].forEach(x=>{a(new THREE.BoxGeometry(.08,.08,.58),Mg,x,.7,0);a(new THREE.BoxGeometry(.06,.22,.06),Mg,x,.58,.2)});
 a(new THREE.BoxGeometry(.74,.025,.025),Mb,0,.51,.33);const st=a(new THREE.BoxGeometry(.05,.45,.02),Mb,0,.8,-.28);st.rotation.x=-.15;a(new THREE.BoxGeometry(.74,.06,.12),Mg,0,1.08,-.39);return g}
function endScene(){state='ending';setScope(false);const u=P.userData;carOut(true);heliOut(true);jetGround();tankOut(true);boatOut(true);
 for(const id of ['heliB','carB','jetB','tankB','boatB'])sty(id,'display','none');document.body.classList.add('cine');
 en.forEach(e=>e.g.visible=false);EH.forEach(h=>h.m.visible=false);
 const face=Math.atan2(EARTH_DIR.x,EARTH_DIR.z);P.position.y=0;pjv=0;P.rotation.set(0,face,0);u.st=0;u.run=0;u.cr=u.cw=u.pr=u.air=0;u.climb=null;
 const ch=makeChair();ch.position.set(P.position.x-Math.sin(face)*.22,0,P.position.z-Math.cos(face)*.22);ch.rotation.y=face;scene.add(ch);END={t:0,ch,face,fl:endFlag(face)};
 (u.guns||[]).forEach(q=>q&&(q.visible=false));u.gun.visible=false;u.flash.visible=false;if(u.wear)u.wear.g.visible=false;
 const S=u.sol;if(S&&ENDC){const C=S.ch>=0&&CHC[S.ch]&&CHC[S.ch].cl,cv=c=>C?C.f(c):c;for(const k in S.A)S.A[k].setEffectiveWeight(0);
  END.a1=S.mx.clipAction(cv(ENDC.SitDown));END.a1.setLoop(THREE.LoopOnce);END.a1.clampWhenFinished=true;END.a2=S.mx.clipAction(cv(ENDC.SitLaughX));END.a1.reset().setEffectiveWeight(1).play();u.endS=1}
 SND.win()}
function endTick(dt){const E=END;E.t+=dt;const t=E.t,p=P.position,f=E.face,fx=Math.sin(f),fz=Math.cos(f);themeTick(dt);anim(P,dt,false);endFlagTick(E,dt);
 if(E.a2&&!E.l&&t>2.0){E.l=1;E.a2.reset().setEffectiveWeight(1).play();E.a1.crossFadeTo(E.a2,.8,false)}
 if(t<6.5)orbit(p.x,p.y+.9,p.z,3.5-t*.1,.14,f+.8-t*.17);
 else{const k=Math.min(1,(t-6.5)/3),e=k*k*(3-2*k),bd=2.2+1.2*e,cy=2.1+.5*e;cam.position.set(p.x-fx*bd+fz*.5,cy,p.z-fz*bd-fx*.5); /* من ورا وفوق: الروبوت تحت والأرض بالسما */
  cam.lookAt(p.x+fx*20,cy-2.2*(1-e)+.6*e,p.z+fz*20)}
 if(t>12.5&&!E.shown){E.shown=1;document.body.classList.remove('cine');
  const out=()=>{if(E.a1)E.a1.stop();if(E.a2)E.a2.stop();P.userData.endS=0;scene.remove(E.ch);if(E.fl)scene.remove(E.fl.g);state='menu'};
  show(tl('🏆 انتصرت على الغزو الفضائي!','🏆 You defeated the alien invasion!'),endStats(),tl('🏠 القائمة الرئيسية','🏠 Main menu'),()=>{out();intro()});
  const ng=$('ngbtn');if(ng)ng.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();out();ngStart()})}}
/* علم القمر: بيطلع من الأرض جنب الكرسي وبيرفرف */
function endFlag(face){const g=new THREE.Group(),c=document.createElement('canvas');c.width=128;c.height=80;const x=c.getContext('2d');
 x.fillStyle='#14204a';x.fillRect(0,0,128,80);x.fillStyle='#ffc23a';x.fillRect(0,0,128,10);x.fillRect(0,70,128,10);x.beginPath();x.arc(64,40,19,0,6.283);x.fill();x.fillStyle='#14204a';x.beginPath();x.arc(73,34,16,0,6.283);x.fill();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const geo=new THREE.PlaneGeometry(1.3,.8,14,6);geo.translate(.65,0,0);
 const cl=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));cl.position.y=2.1;g.add(cl);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.6,8),new THREE.MeshLambertMaterial({color:0xd8dde4}));pole.position.y=1.3;g.add(pole);
 const tip=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshLambertMaterial({color:0xffc23a}));tip.position.y=2.62;g.add(tip);
 const ya=face+.8-1.1+Math.PI+.45; /* ورا الروبوت من جهة الكاميرا (بنص لفّتها) لحتى يبيّن بالصورة */g.position.set(P.position.x+Math.sin(ya)*2.8,0,P.position.z+Math.cos(ya)*2.8);g.rotation.y=ya+Math.PI;g.scale.set(.85,.01,.85);scene.add(g);
 return {g,cl,b:Float32Array.from(geo.attributes.position.array)}}
function endFlagTick(E,dt){const F=E.fl;if(!F)return;const t=E.t,k=Math.min(1,t/1.2);F.g.scale.y=.85*(.01+.99*(1-Math.pow(1-k,3)));
 const a=F.cl.geometry.attributes.position,b=F.b;for(let i=0;i<a.count;i++){const x=b[i*3];a.array[i*3+2]=Math.sin(x*4-t*5)*.09*x}a.needsUpdate=true;F.cl.geometry.computeVertexNormals()}
/* شاشة النهاية: إحصائياتك كلها، وزر لعبة جديدة+ */
function endStats(){let st=0;for(let m=1;m<=LV.length;m++)st+=STARS[m]||0;const fm=n=>Math.round(n).toLocaleString('en-US');
 const row=(i,a,v)=>'<div class="esr"><i>'+i+'</i><span>'+a+'</span><b dir="ltr">'+v+'</b></div>';
 return '<div class="estat"><p>'+tl('🤖 الروبوت الذهبي خلّص المهمة الأخيرة، والأرض بأمان… وهو قاعد يتفرّج عليها ويضحك 😂','🤖 The Golden Robot finished the final mission. Earth is safe… and he sits there watching it, laughing 😂')+'</p>'+
  row('⭐',tl('النجوم','Stars'),st+' / '+LV.length*3)+row('💀',tl('الأعداء يلي قتلتهن','Enemies defeated'),fm(KILLS))+row('💵',tl('المصاري يلي جمعتها','Money earned'),fm(EARN))+
  row('🗼',tl('طوابق البرج','Tower floors'),twLayers()+' / '+TW_N)+(NGP>0?row('💎',tl('لعبة جديدة+','New Game+'),NGP):'')+
  '<p>'+tl('شكراً إنك لعبت هروب للقمر 🌕❤️','Thanks for playing Moon Escape 🌕❤️')+'</p>'+
  '<button id="ngbtn">💎 '+tl('لعبة جديدة+ '+(NGP+1),'New Game+ '+(NGP+1))+'<small>'+tl('من المرحلة 1 · الأعداء أقوى · بتضل أسلحتك وقدراتك ومصاريك · طوابق البرج بتصير ألماس','From level 1 · stronger enemies · keep your weapons, perks and money · tower floors turn to diamond')+'</small></button></div>'}
function ngStart(){NGP++;TOP=1;CUR=1;mission=1;UNL=false;save();state='menu';intro();toast('💎 '+tl('لعبة جديدة+ '+NGP+' بلّشت! الأعداء أقوى '+Math.round(Math.min(5,NGP)*20)+'%','New Game+ '+NGP+' started! Enemies are '+Math.round(Math.min(5,NGP)*20)+'% stronger'),4000)}
/* تنظيف ذاكرة كرت الشاشة: كل شي انشال من المشهد مع بداية المرحلة منحرّر هيكله العظمي (تكستشر العظام)
   والأشكال اللي ما عاد حدا عم يستعملها. بلا هيك الذاكرة بتكبر مع كل مرحلة وبيتقل الموبايل */
function gpuSweep(before){const on=new Set(),live=new Set();scene.traverse(o=>{on.add(o);if(o.geometry)live.add(o.geometry)});
 for(const o of before){if(on.has(o))continue;if(o.isSkinnedMesh&&o.skeleton&&o.skeleton.boneTexture)o.skeleton.dispose();if(o.geometry&&!live.has(o.geometry)&&!o.geometry.userData.keep)o.geometry.dispose()}}
function startMission(live){if(live!==true)fadeIn();if(DESK){let kk=0;try{kk=localStorage.getItem('mk_keys')}catch(e){}if(!kk){try{localStorage.setItem('mk_keys','1')}catch(e){}setTimeout(()=>keysShow(10000),600)}}if(CINE)cineEnd();menuMoon(false);if(mission===99)try{spaceLoad()}catch(e){}if(mission===1&&!TU.on){let d=0;try{d=localStorage.getItem('mk_tut')}catch(e){}if(!d)tutStart()}const _gs=[];scene.traverse(o=>_gs.push(o));try{startMission0()}finally{gpuSweep(_gs)}}
function startMission0(){
 CG.call('game','gameplayStart');P.userData.dying=false;P.visible=true;if(P.userData.climb){P.userData.climb=null;P.userData.gun.visible=true}P.rotation.order='XYZ';
 en.forEach(e=>{if(e.laser)scene.remove(e.laser)});[...en.map(e=>e.g),...dead.filter(e=>e.g!==P).map(e=>e.g),...[bul,coins,crates,fxs,meds].flatMap(a=>a.map(o=>o.m))].forEach(o=>scene.remove(o));
 en.length=dead.length=bul.length=coins.length=crates.length=fxs.length=meds.length=0;if(breach){scene.remove(breach.m);breach=null}if(base)scene.remove(base);if(plane){scene.remove(plane);plane=null;engineStop()}if(chute)scene.remove(chute);if(hole){scene.remove(hole.m);hole=null}smashReset();evClear();trvClear();nxClear();clearSky();P.rotation.x=P.rotation.z=0;
 resetHunt();closeGate();twClear();TW=null;trClear();carClear();horseClear();gliderClear();heliClear();jetClear();tankClear();seaClear();if(!isTower())TWCP=0;
 base=new THREE.Group();
 bx(9,4,9,M_conc,0,2,0,base);bx(10,.5,10,0x5a3028,0,4.25,0,base);bx(2,2.6,.2,0x1d1d1d,0,1.3,4.55,base);
 [-2.8,2.8].forEach(x=>bx(1.4,.6,.2,0x15242e,x,2.4,4.55,base));
 bx(2.2,7,2.2,M_conc,3,3.5,3,base);bx(3,1.2,3,0x4a5236,3,7.6,3,base);bx(3.4,.25,3.4,0x333a26,3,8.4,3,base);
 cyl(.07,.07,5,0x222222,-3.5,7,-3,base);bx(1.8,1,.06,0xa82822,-2.6,9,-3,base);
 base.position.set(0,0,-30);base.hp=base.max=60+30*ML();scene.add(base);
 hp=MAXHP();wi=0;setScope(false);MS={k:{},rush:0,snipFar:0,stealth:0,boss:0,t:0,minHp:1,won:false,side:0};cd=0;shotT=9;covered=false;P.userData.st=0;P.userData.gun.visible=true;pjv=0;P.position.set(0,24,DZ);P.rotation.y=Math.PI;P.visible=false;fx=0;fz=-1;state='drop';T=0;spawnT=2;crateT=6;
 jumped=false;camYaw=CAM0.yaw;camPitch=CAM0.pitch;camDist=CAM0.dist;camSet=false;
 chute=null;if(!isTower()&&!isTrain()){plane=makePlane();plane.position.set(-48,55,DZ);scene.add(plane);engineStart();$('jump').textContent='🪂 إنزال'}
 /* عدد محدد لكل مرحلة: 8 ثم +3، منهم 4 حراس على السور */
 if(!isTower()&&!isTrain()){total=Math.min(14,8+2*(mission-1)); /* سقف لعدد الأعداء جوا القلعة لحتى ما يتقل عالموبايل */{const rest=total-4,out=Math.floor(rest/2);for(let i=0;i<4;i++)spawnEnemy('guard',i);for(let i=0;i<out;i++)spawnEnemy(fieldKind(i));for(let i=0;i<rest-out;i++)spawnEnemy('yard',i)}
 medBag(14,-5)} /* كيس دم واحد بس بالخريطة */
 P.userData.endS=0;document.body.classList.remove('cine','inmenu');if(mission>=100)loadEnd();setupLevel();if(mission>=5&&!isTower()&&!isTrain()){let x=-14,z=-3,i=0;do{x=rnd(-20,20);z=rnd(-8,6)}while(!free(x,z,.8)&&++i<60);vest(x,z)} /* درع واحد بالخريطة */if(mission>=13)loadHeli();if(vehOK('car',15))spawnCar();if(vehOK('horse',21))spawnHorse();if(vehOK('glider',31))spawnGlider();if(vehOK('heli',17))spawnHeli();if(vehOK('tank',19)){loadTank();spawnTank()}if(lvl().naval&&mission<=LV.length){loadSea();seaSpawn()}if(!isTower()&&!isTrain()&&(vehOK('jet',18)||lvl().ehel)){loadAir();if(vehOK('jet',18))spawnJet();if(lvl().ehel)spawnEH(lvl().ehel)}{const o=OWN(),nw=o.find(i=>W[i].lv===mission);wi=nw!==undefined?nw:o[o.length-1];fitGuns(P)}loadChar(wantChar());save();
 nxSetup();if(mission>=22){loadTruck();if(themeOf(mission)==='coast'&&!SEAM.boat&&!loadSea.l&&!evStart.b){evStart.b=1;loadVeh('vehicles/speedboat.glb',m=>{if(!SEAM.boat)SEAM.boat=fitVeh(m,7,0,'z')})}}
 hqStop();setTimeout(()=>{if(state==='play'||state==='fall'||state==='drop'||state==='evin'){const nw=W.find(w=>w.lv===mission);if(nw&&mission>1)toast('🔫 سلاح جديد: '+nw.n+(nw.zoom?' (زر 🔭 للسكوب)':''),4500);if(typeof TU!=='undefined'&&TU.on)toast('🎯 '+goal(mission).t,5500);else hqBrief()}},mission===1?2600:1400);
 $('on').textContent='المهمة '+mission+': '+NAMES[(mission-1)%3];$('bf').style.width='100%';hide();hud();if(isTower())startTower();else if(isTrain())startTrain();else toast(mission===1?'✈️ اضغط «إنزال» لتقفز':'المرحلة '+mission+(WX?' · '+tl(WXS[WX].n[0],WXS[WX].n[1]):'')+(window.NODROP?'':' · ✈️ اضغط «إنزال»'))
}
/* بطاقة الفوز: أرقام بمربعات، شرط المرحلة بشريط تقدّم، وسطر للمرحلة الجاية */
/* النجوم التلاتة: الفوز، المهمة الجانبية (أو السرعة بالمراحل اللي ما فيها بيت)، والصحة فوق النص */
function starRows(){const sd=sideOn(mission),sf=!sd&&fireSide(mission);return[[1,tl('خلّصت المهمة','Mission done')],[sd||sf?MS.side:MS.t<180+phExtra()?1:0,sd?tl('📜 خريطة العدو','📜 Enemy map'):sf?tl('🔥 لهّيت 3 أعداء بالنار','🔥 Distracted 3 enemies with fire'):(m=>tl('⏱️ بأقل من '+m+' دقايق','⏱️ Under '+m+' minutes'))(Math.round((180+phExtra())/60))],[MS.minHp>=.5?1:0,tl('❤️ صحتك ما نزلت عن النص','❤️ Health stayed above half')]]}
/* ===== لوحة الأرقام القياسية (محلية على هالجهاز؛ الأونلاين لما يجي حساب Supabase) ===== */
let REC;try{REC=JSON.parse(localStorage.getItem('mk_rec')||'null')}catch(e){}REC=REC||{t:{},k:{},wins:0,maxK:0,maxKm:0};
function recSave(){try{localStorage.setItem('mk_rec',JSON.stringify(REC))}catch(e){}}
/* بيرجع شو الأرقام اللي انكسرت بهالفوز */
function recWin(t){const out=[],m=mission,kc=MS.kc||0;REC.wins++;
 if(REC.t[m]!=null&&t<REC.t[m])out.push(tl('⏱️ أسرع وقت للمرحلة ','⏱️ Fastest time on level ')+m+': '+t+tl('ث','s')+' ('+tl('كان ','was ')+REC.t[m]+')');
 if(REC.t[m]==null||t<REC.t[m])REC.t[m]=t;
 if(REC.k[m]!=null&&kc>REC.k[m])out.push(tl('💀 أكتر قتلى بالمرحلة ','💀 Most kills on level ')+m+': '+kc);
 if(REC.k[m]==null||kc>REC.k[m])REC.k[m]=kc;
 if(kc>REC.maxK&&REC.wins>1)out.push(tl('🔥 أعلى قتلى بمرحلة وحدة: ','🔥 Most kills in one level: ')+kc);
 if(kc>REC.maxK){REC.maxK=kc;REC.maxKm=m}
 recSave();return out}
function recHTML(){const ts=Object.entries(REC.t).map(([m,t])=>[+m,t]).sort((a,b)=>b[0]-a[0]).slice(0,12),st=Object.values(STARS).reduce((a,b)=>a+b,0),lg=loginDays().L;
 const tile=(v,k)=>'<div><b>'+v+'</b><small>'+k+'</small></div>';
 return '<div dir="'+(LANG==='en'?'ltr':'rtl')+'"><div class="rw rec">'+tile(Math.max(0,...Object.keys(STARS).map(Number).filter(m=>STARS[m]>0)),tl('أعلى مرحلة','Top level'))+tile(st+'★',tl('النجوم','Stars'))+tile(KILLS,tl('القتلى','Kills'))+tile(REC.maxK,tl('أكتر قتلى بمرحلة','Best kills/level'))+tile(REC.wins,tl('انتصارات','Wins'))+tile((lg.n||0)+'🔥',tl('أيام ورا بعض','Login streak'))+'</div>'
  +(ts.length?'<div class="rtab"><div class="rh"><span>'+tl('المرحلة','Level')+'</span><span>⏱️ '+tl('أسرع وقت','Best time')+'</span><span>💀 '+tl('أكتر قتلى','Most kills')+'</span><span>★</span></div>'+ts.map(([m,t])=>'<div><span>'+m+'</span><span>'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'</span><span>'+(REC.k[m]||0)+'</span><span>'+'★'.repeat(STARS[m]||0)+'</span></div>').join('')+'</div>':'<p>'+tl('خلّص مرحلة لتبلّش أرقامك','Finish a level to start your records')+'</p>')
  +'<p class="rnote">'+tl('🌍 لوحة العالم (أونلاين) جاية قريباً','🌍 Online world board coming soon')+'</p></div>'}
function winHTML(c,g,t,up){const sr=starRows(),ns=sr.filter(r=>r[0]).length;STARS[mission]=Math.max(STARS[mission]||0,ns);
 const cbn=chapBonus().map(([ch,a,b])=>'<div class="newrec">🎁 '+tl('الجبهة '+ch+' كاملة ⭐30/30','Chapter '+ch+' complete ⭐30/30')+'<small>🔓 '+tl('انفتحت المراحل '+a+'–'+b,'Unlocked levels '+a+'–'+b)+'</small></div>').join('');if(cbn)setTimeout(()=>{if(!play('record',.9))SND.win()},1600);
 const stars='<div class="stars">'+sr.map(r=>'<i class="'+(r[0]?'on':'')+'">★</i>').join('')+'</div>'+(ns<3?'<div class="srow">'+sr.filter(r=>!r[0]).map(r=>'<span>✗ '+r[1]+'</span>').join('')+'</div>':'');const rq=reqRows(mission).filter(r=>!r[0]).map(([o,x,h,w])=>'<div class="rq'+(o?' ok':'')+'"><span>'+(o?'✅ ':'🎯 ')+x.replace(/^🎯 /,'')+'</span>'+(w>1?'<i class="pb"><i style="width:'+Math.min(100,h/w*100)+'%"></i></i><em>'+Math.min(h,w)+'/'+w+'</em>':'')+'</div>').join('');
 const L=lvl(mission+1),nx=up?'<div class="nx">🔓 '+tl('المرحلة ','Level ')+(mission+1)+': <b>'+L.f+'</b></div>':'<div class="nx lock">🔒 '+tl('كمّل الشرط لتنفتح المرحلة الجاية','Complete the objective to unlock the next level')+'</div>';
 const tile=(v,k)=>'<div><b'+(/^\+?\d+$/.test(v)?' data-cu="'+v+'"':'')+'>'+v+'</b><small>'+k+'</small></div>';
 return stars+cbn+(window._RB&&_RB.length?'<div class="newrec">🏆 '+tl('رقم قياسي جديد!','New record!')+'<small>'+_RB.join('<br>')+'</small></div>':'')+'<div class="rw">'+tile('+'+c,ico('cash'))+tile('+'+g,ico('coin'))+tile(gems,ico('gem'))+tile(t+tl('ث','s'),'⏱️')+'</div>'+rq+nx}
/* أصوات النجوم + عدّاد الأرقام بشاشة الفوز */
function winFx(){const on=[...document.querySelectorAll('#op .stars i')].map(i=>i.classList.contains('on'));on.forEach((o,i)=>{if(o)setTimeout(()=>{if(state!=='menu')tone(660+i*220,990+i*260,.16,.09,'triangle')},520+i*300)});
 for(const b of document.querySelectorAll('#op [data-cu]')){const s=b.dataset.cu,plus=s[0]==='+',n=+s.replace('+',''),t0=performance.now()+1150;b.textContent=(plus?'+':'')+0;
  const st=()=>{const k=clamp((performance.now()-t0)/700,0,1),e=1-Math.pow(1-k,3);b.textContent=(plus?'+':'')+Math.round(n*e);if(k<1&&b.isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}}
function win(){MS.won=true;hqStop();setTimeout(()=>hqSay('e_win',false),1400);const RB=window._RB=recWin(Math.round(H.time));if(RB.length)setTimeout(()=>{if(!play('record',.9))SND.win()},900);if(DTH[mission]){delete DTH[mission];try{localStorage.setItem('mk_dth',JSON.stringify(DTH))}catch(e){}}const c=150*mission,g=3*mission,t=Math.round(H.time),bonus=Math.max(5,30-Math.floor(t/6));{const ns=starRows().filter(r=>r[0]).length;dayAdd('win',1);dayAdd('star3',ns===3?1:0);dayAdd('fast',MS.t<120+phExtra()?1:0);dayAdd('hp',MS.minHp>=.5?1:0)}cash+=Math.round(c*pkM('cash',.15));gold+=g+bonus;gems++;hud();const up=UNL=reqOk(mission);if(up&&NGP>0)NGD[mission]=NGP;if(up)TOP=Math.max(TOP,mission+1);loadChar(up?chOf(mission+1):wantChar());if(up)TWCP=0;SND.win();setUV(false);toolUI();
 if(mission>=100&&ENDC){save();CG.call('game','gameplayStop');endScene();return}
 show('✅ '+tl('تمت المهمة ','Mission complete ')+mission,winHTML(c,g+bonus,t,up),up?'تابع للمرحلة التالية 🕳️':'عيد المرحلة 🔁',()=>twAfterWin(openPortal));winFx();save();offerShop(false);offerDouble(c,g+bonus);CG.call('game','gameplayStop');CG.call('game','happytime')}
/* ===== الانتقال بين المراحل: حفرة ثم سقوط من السماء وفتح المظلة ===== */
let hole=null,sky=[],vfall=0,windT=0;
const intoHole=()=>{if(!hole||!UNL||P.userData.climb||dd(P.position,hole.m.position)>=1.5)return false;setScope(false);state='dive';T=0;SND.chute();return true};
function holeSpot(){const p=P.position;for(let r=5;r<30;r+=1)for(let k=0;k<16;k++){const a=k*Math.PI/8+Math.PI,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
  if(Math.abs(x)>38||Math.abs(z)>38||inFort({x,z})!==inFort(p))continue;const q={x,y:0,z};push(q,2);if(Math.hypot(q.x-x,q.z-z)<.01)return{x,z}}return{x:0,z:12}}
/* live = الشرط كمل بنص المعركة: الحفرة بتطلع والقتال بيكمّل */
function openPortal(live){if(isTower()&&live===true)return; /* العمارة: الهليكوبتر بتاخدك بعد شاشة الفوز، ما في حفرة */
 if(isTrain()){sty('trnB','display','none');if(live===true)return;hide();if(TRN&&TRN.drive){TRN.drive=0;try{engineStop()}catch(e){}}if(!UNL){startMission();return}if(TRN&&trNextOK()){trRide();return}mission++;UNL=false;state='adwait';lvAd(mission,()=>startMission());return} /* القطار بعيد عن الخريطة: ما في حفرة، بتنتقل دغري للمرحلة الجاية */
 if(evacOK()&&!(TW&&TW.heli)){if(live!==true){hide();state='portal'}if(EV){toast(tl('🟢 المركبة لسّا ناطرتك عند الدخان الأخضر','🟢 Your ride is still waiting at the green smoke'));return}evStart();$('on').textContent=tl('🟢 روح عالدخان الأخضر للمرحلة الجاية','🟢 Head to the green smoke for the next level');$('bf').style.width='0%';return}
 if(TW&&TW.heli&&live!==true){hide();if(!UNL){startMission();return}state='hfly';T=0;P.visible=false;try{engineStart()}catch(e){}toast(tl('🚁 ركبت الهليكوبتر... يلّا عالمرحلة الجاية','🚁 You boarded the helicopter... on to the next level'));return} /* العمارة: الهليكوبتر بتاخدك، ما في حفرة */
 if(live!==true){hide();state='portal'}if(hole){toolUI();toast('🕳️ الحفرة لسّا ناطرتك');return}const q=holeSpot(),m=new THREE.Group(),flat=(r,h,c,y,o)=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1}));k.position.y=y;m.add(k);return k};
 flat(1.6,.04,0x3a2a18,.03,1);flat(1.35,.04,0x060409,.06,1);const glow=flat(.75,.02,0x6b3fd0,.09,.7),beam=flat(1.05,7,0xa98bff,3.5,.16);
 for(let i=0;i<14;i++){const a=i*Math.PI/7;bx(rnd(.35,.6),rnd(.2,.4),rnd(.35,.55),0x6e6a60,Math.sin(a)*1.6,.12,Math.cos(a)*1.6,m).rotation.y=a+rnd(-.4,.4)}
 m.position.set(q.x,0,q.z);scene.add(m);hole={m,glow,beam,t:0};
 $('on').textContent='🕳️ ارمِ حالك بالحفرة للمرحلة التالية';$('bf').style.width='0%';toolUI();toast('🕳️ ظهرت حفرة قريبة منك')}
function clearSky(){sky.forEach(o=>scene.remove(o));sky.length=0}
function startFall(){P.visible=true;P.position.set(rnd(-18,18),58,DZ);vfall=4;windT=0;state='fall';toast('🪂 افتح المظلة قبل ما توصل للأرض!');
 const M=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false});
 for(let i=0;i<26;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(rnd(.8,2.2),8,6),M),a=rnd(0,6.28),r=rnd(5,16);c.position.set(P.position.x+Math.sin(a)*r,rnd(14,52),22+Math.cos(a)*r*.7-5);c.scale.y=.45;scene.add(c);sky.push(c)}
 $('jump').textContent='🪂 افتح المظلة';toast('🕳️ عم تسقط! افتح المظلة')}
function openChute(){if(state!=='fall')return;if(P.position.y<1.5){toast('⚠️ متأخر! ما في وقت للمظلة');return}state='drop';jumped=true;T=0;$('jump').style.display='none';$('jump').classList.remove('warn');P.rotation.x=P.rotation.z=0;
 chute=makeChute();chute.position.copy(P.position);scene.add(chute);SND.chute()}
function lose(){DTH[mission]=(DTH[mission]||0)+1;try{localStorage.setItem('mk_dth',JSON.stringify(DTH))}catch(e){}if(DTH[mission]===2)setTimeout(()=>toast(tl('🫡 خففنا الصعوبة شوي بهالمرحلة','🫡 We made this level a bit easier'),3500),3800);carOut(true);horseOut(true);heliOut(true);jetGround();tankOut(true);boatOut(true);sty('heliB','display','none');sty('carB','display','none');state='over';fb=false;covered=false;{const u=P.userData;u.climb=null;u.st=0;u.pr=u.cw=0;u.body.rotation.x=0;u.body.position.z=0}kill(P,true);SND.lose();setTimeout(()=>{if(state==='over'){show('❌ فشلت المهمة','سقط المقاتل. قوّي حالك من المتجر وجرّب مرة تانية.','إعادة المحاولة',startMission);save();offerShop(false);offerRevive();CG.call('game','gameplayStop')}},P.userData.sol&&P.userData.sol.D?Math.min(3300,P.userData.sol.D.getClip().duration*800):1400)}

/* ===== التحكم ===== */
addEventListener('keydown',e=>{K[e.key.toLowerCase()]=true;if(e.key===' ')e.preventDefault()});addEventListener('keyup',e=>{K[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;fb=false});
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();
 /* موسيقى المقدمة: لما تسكّر الشاشة أو تطلع من اللعبة بتوقف، وإلا بتضل بشاشة القفل وكبستها بتفتح برنامج تاني */
 try{if(document.hidden)bgAudio(true);else bgAudio(false)}catch(e){}});
/* الآيفون بيخلّي المشغّل بشاشة القفل حتى لو الموسيقى موقّفة: منفرّغ ملف الموسيقى ومنسكّر جلسة الصوت لحتى يختفي المشغّل كلّياً */
function bgAudio(off){if(off){if(!IMUS.paused)IMUS._bg=1;IMUS.pause();if(IMUS.getAttribute('src')){IMUS.removeAttribute('src');IMUS.load()}
  try{if(navigator.mediaSession){navigator.mediaSession.metadata=null;navigator.mediaSession.playbackState='none'}}catch(e){}try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}return}
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(!IMUS.getAttribute('src')){IMUS.src='sfx/intro.mp3?v=3';IMUS.preload='none'}
 if(IMUS._bg){IMUS._bg=0;if(state==='menu'&&!muted)introMusic(true)}}
addEventListener('pagehide',()=>{try{bgAudio(true);if(AC)AC.suspend()}catch(e){}});
addEventListener('blur',()=>{if(document.hidden)try{bgAudio(true)}catch(e){}});
let jx=0,jy=0,jid=null;const joy=$('joy');
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
function jm(e){const r=joy.getBoundingClientRect(),k=r.width?r.width/130:1;let dx=(e.clientX-r.left)/k-65,dy=(e.clientY-r.top)/k-65;const l=Math.hypot(dx,dy),m=55;if(l>m){dx*=m/l;dy*=m/l}
 jx=dx/m;jy=dy/m;$('kn').style.transform='translate('+dx+'px,'+dy+'px)'}
const je=e=>{if(e.pointerId===jid){jid=null;jx=jy=0;$('kn').style.transform=''}};joy.addEventListener('pointerup',je);joy.addEventListener('pointercancel',je);
const f=$('fire');f.addEventListener('pointerdown',e=>{fb=true;f.setPointerCapture(e.pointerId)});f.addEventListener('pointerup',()=>fb=false);f.addEventListener('pointercancel',()=>fb=false);
addEventListener('contextmenu',e=>e.preventDefault());
/* وضعيات المقاتل: قفز، جلوس، انبطاح */
function setSt(n){if(state!=='play'||P.userData.swim)return;const u=P.userData;u.st=u.st===n?0:n;if(P.position.y>.05)u.st=0;SND.step();toast(['وقوف',ico('crouch')+' جلوس: أبطأ وأصعب تنصاب',ico('prone')+' انبطاح: زحف بطيء وأصعب كتير تنصاب'][u.st]);hud()}
/* ===== تسلّق الجدران: قرّب من جدار عالي ووجهك عليه واضغط «قفز».
   الجدران العادية ثانية، والسور ثانيتين وانت مكشوف للحراس (طريق تالت للاقتحام غير الباب والإلهاء) ===== */
const CLIMB_T=1.5,CLIMB_FORT=2.6,CLIMB_RISE=.784; /* سرعة طلوع حركة Mixamo بالمتر/ثانية */
/* حركتين من Mixamo: «Climbing Up Wall» للطلوع، و«Climbing To Top» للطلعة فوق الحافة.
   حركة الحافة فيها مسار الورك (قديش بيطلع وقديش بيتقدم)، فاللعبة بتمشي المقاتل عليه بالضبط.
   منستعمل قطعتها من 0.4 لـ 3.3 ثانية (قبلها تحضير وبعدها وقفة).
   الجدار العادي أسرع، والسور أبطأ ومكشوف أكتر */
const CT0=.4,CT1=3.3,CL_SPD={wall:{up:1.8,top:2.3,turn:.35,down:2},fort:{up:1.8,top:2.2,turn:.38,down:2}};
/* النزلة: بيلفّ وجهه عالجدار وبيتدلّى من الحافة (الإيدين عالحافة = القدمين أوطى منها بـ 2 متر)،
   وبعدين «Climbing Down Wall» من النقطة يلي بتناسب هالعلو لحدّ ما يوقف عالأرض */
const HANG=2.03;
function rootAt(R,t){let i=1;while(i<R.length-1&&R[i][0]<t)i++;const a=R[i-1],b=R[i],e=Math.min(1,Math.max(0,(t-a[0])/((b[0]-a[0])||1)));return[a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]}
function climbSpot(){if(state!=='play'||P.userData.swim||P.userData.climb||P.position.y>.01||P.userData.st===2)return null;
 const p=P.position,fx0=Math.sin(P.rotation.y),fz0=Math.cos(P.rotation.y);let best=null,bd=.8;
 for(const o of cov){if(o.low||o.r||o===BASE_COV||Math.min(o.hx,o.hz)*2>1.3)continue;const ax=o.hx<o.hz, /* بنقطع الجدار عرضياً */
  sd=(ax?Math.sign(p.x-o.x):Math.sign(p.z-o.z))||1,gap=ax?Math.abs(p.x-o.x)-o.hx:Math.abs(p.z-o.z)-o.hz,lat=ax?Math.abs(p.z-o.z)-o.hz:Math.abs(p.x-o.x)-o.hx;
  if(gap>bd||gap<-.05||lat>-.3)continue;if((ax?-sd*fx0:-sd*fz0)<.45)continue; /* لازم يكون وجهه عالجدار */
  bd=gap;best={o,ax,sd}}
 return best}
function startClimb(c){const o=c.o,u=P.userData,p=P.position,fort=!!o.fort,h=o.h||(fort?FH:2.6),th=c.ax?o.hx:o.hz,mid=c.ax?o.x:o.z;
 P.rotation.y=c.ax?Math.atan2(-c.sd,0):Math.atan2(0,-c.sd);
 const a=mid+c.sd*(th+.5),b=mid-c.sd*(th+BODY+.15),edge=mid+c.sd*th,lx=Math.cos(P.rotation.y),lz=-Math.sin(P.rotation.y),L=c.ax?p.z:p.x;
 /* مكان الإيدين عحافة الجدار: الشمال (+x المحلي) واليمين */
 const hand=k=>c.ax?new THREE.Vector3(edge+lx*k*.27,h+.03,L+lz*k*.27):new THREE.Vector3(L+lx*k*.27,h+.03,edge+lz*k*.27);
 u.climb={t:0,dur:fort?CLIMB_FORT:CLIMB_T,h,ax:c.ax,a,b,step:0,hands:[hand(1),hand(-1)]};
 const S=u.sol,R=CLIPS.ClimbTop&&CLIPS.ClimbTop.root;
 if(S&&S.A.Climb&&S.A.ClimbTop&&R){const sp=CL_SPD[fort?'fort':'wall'],r0=rootAt(R,CT0),r1=rootAt(R,CT1),dy=r1[0]-r0[0],df=r1[1]-r0[1],pre=Math.max(0,h-dy);
  Object.assign(u.climb,{mode:'anim',ph:pre>0?'up':'top',mid,th,pre,sy:(h-pre)/dy,sf:Math.abs(mid-a)/df,dir:-c.sd,r0,R,sp,tt:CT0,dt0:0});
  S.A.Climb.reset();S.A.Climb.play();S.A.Climb.setEffectiveWeight(0);S.A.Climb.timeScale=sp.up;
  S.A.ClimbTop.stop();if(pre<=0){S.A.ClimbTop.reset();S.A.ClimbTop.time=CT0;S.A.ClimbTop.timeScale=sp.top;S.A.ClimbTop.play()}}
 u.st=0;u.gun.visible=false;u.flash.visible=false;pjv=0;covered=false;SND.step();hud()}
function climbUpdate(dt){const u=P.userData,c=u.climb,p=P.position;if(c.mode==='anim')return climbAnim(dt);c.t+=dt;const k=Math.min(1,c.t/c.dur),set=v=>{if(c.ax)p.x=v;else p.z=v};
 if(k<.72){const e=k/.72;set(c.a);p.y=c.h*e*e*(3-2*e);if((c.step-=dt)<=0){SND.step();c.step=c.dur*.18}}      /* طلوع: إيد ورا إيد */
 else if(k<.88){const e=(k-.72)/.16;set(c.a+(c.b-c.a)*e);p.y=c.h+.18*Math.sin(Math.PI*e)}                   /* فوق الحافة */
 else{const e=(k-.88)/.12;set(c.b);p.y=c.h*(1-e*e)}                                                          /* نزلة عالجهة التانية */
 if(k>=1){p.y=0;u.climb=null;u.gun.visible=true;push(p,BODY);SND.land();hud()}}
let climbHint=false;function climbUI(){const on=!!climbSpot(),el=$('bJump').querySelector('small');if(el&&el.textContent!==(on?'تسلّق':'قفز'))el.textContent=on?'تسلّق':'قفز';
 if(on&&!climbHint){climbHint=true;toast('🧗 اضغط «تسلّق» لتطلع عالجدار')}}
/* رفع السلاح حوالين المسكة الخلفية (مش حوالين أوله)، لحتى ما ينزل الأخمص بالأرض */
const _tq=new THREE.Quaternion(),_tp=new THREE.Vector3(),_tr=new THREE.Vector3(),_tx=new THREE.Vector3(1,0,0),_tx2=new THREE.Vector3();
function tuckGun(u){const g=u.gun;if(!u.gunBase)u.gunBase=g.position.clone();const q=u.guns[u.w],gp=u.sol&&u.sol.grip[u.w];
 _tp.set(0,0,0);if(q){_tp.copy(q.position);if(gp)_tp.add(_tr.copy(gp[0]).applyQuaternion(q.quaternion))}
 const a=-(u.tuck||0)*([.95,.95,0][u.w]||0); /* القاذف طويل وعالكتف: ما منرفعه، بس منقرّبه لجسمه */g.rotation.x=a;_tq.setFromAxisAngle(_tx,a);g.position.copy(u.gunBase).add(_tp).sub(_tr.copy(_tp).applyQuaternion(_tq));/* وبيقرّبه لجسمه (لورا بالعالم، مش بإطار الجسم يلي بيميل وقت الجلوس)، والقاذف بيرفعه شوي */
 const t=u.tuck||0;if(t>.001&&g.parent){g.parent.updateMatrixWorld();
  /* الأب معكوس (scale -1)، فمنحوّل الإزاحة نقطتين بنقطتين بدل الدوران */
  g.parent.getWorldPosition(_tp);_tr.copy(_tp).add(_tx2.set(-Math.sin(P.rotation.y)*.38*t,(u.w===2?.42:0)*t,-Math.cos(P.rotation.y)*.38*t));
  g.parent.worldToLocal(_tp);g.parent.worldToLocal(_tr);g.position.add(_tr.sub(_tp))}}
function climbAnim(dt){const u=P.userData,c=u.climb,p=P.position,S=u.sol,set=v=>{if(c.ax)p.x=v;else p.z=v};c.t+=dt;
 if(c.ph==='up'){set(c.a);p.y=Math.min(c.pre,p.y+CLIMB_RISE*c.sp.up*dt);if((c.step-=dt)<=0){SND.step();c.step=.32/c.sp.up}
  if(p.y>=c.pre){c.ph='top';if(S){S.A.ClimbTop.reset();S.A.ClimbTop.time=CT0;S.A.ClimbTop.timeScale=c.sp.top;S.A.ClimbTop.play()}}}
 else if(c.ph==='top'){c.tt=Math.min(CT1,c.tt+dt*c.sp.top);const r=rootAt(c.R,c.tt);p.y=c.pre+(r[0]-c.r0[0])*c.sy;set(c.a+c.dir*(r[1]-c.r0[1])*c.sf);
  if((c.step-=dt)<=0){SND.step();c.step=.5/c.sp.top}
  if(c.tt>=CT1){c.top=c.ax?p.x:p.z;const D=CLIPS.ClimbDown&&CLIPS.ClimbDown.root;
   if(S&&S.A.ClimbDown&&D){const end=D[D.length-1][1],y0=Math.max(0,c.h-HANG);
    /* الحركة كاملة من أولها، وطلعتها منضغطة لتناسب علو التدلّي لهالجدار */
    Object.assign(c,{ph:'turn',dt0:0,D,dend:end,dsc:y0/((D[0][1]-end)||1),dt1:0,y0,r0y:P.rotation.y,hang:c.mid+c.dir*(c.th+.55)});
    S.A.ClimbDown.reset();S.A.ClimbDown.time=c.dt1;S.A.ClimbDown.timeScale=0;S.A.ClimbDown.play()}
   else{c.ph='drop';c.dt0=0}}}
 else if(c.ph==='turn'){c.dt0+=dt;const e=Math.min(1,c.dt0/c.sp.turn),s=e*e*(3-2*e);P.rotation.y=c.r0y+Math.PI*s;
  set(c.top+(c.hang-c.top)*s);p.y=c.h+(c.y0-c.h)*e*e;
  if(e>=1){c.ph='down';c.dd=c.dt1;if(S)S.A.ClimbDown.timeScale=c.sp.down;SND.step()}}
 else if(c.ph==='down'){c.dd=Math.min(c.D[c.D.length-1][0],c.dd+dt*c.sp.down);const r=rootAt(c.D,c.dd);p.y=Math.max(0,Math.min(c.y0,(r[0]-c.dend)*c.dsc));set(c.hang);
  if((c.step-=dt)<=0){SND.step();c.step=.4/c.sp.down}
  if(c.dd>=c.D[c.D.length-1][0]){p.y=0;u.climb=null;u.gun.visible=true;if(S){S.A.ClimbTop.stop();S.A.ClimbDown.stop()}push(p,BODY);SND.land();hud()}}
 else{c.dt0+=dt;const e=Math.min(1,c.dt0/.38);set(c.top+(c.b-c.top)*Math.min(1,e*1.6));p.y=c.h*(1-e*e);
  if(e>=1){p.y=0;u.climb=null;u.gun.visible=true;if(S){S.A.ClimbTop.stop()}push(p,BODY);SND.land();hud()}}}
function hop(){if(state!=='play'||P.userData.swim)return;const u=P.userData;if(u.st===2){u.st=0;hud();return}if(P.position.y>.01||u.climb)return;{const c=climbSpot();if(c){startClimb(c);return}}u.st=0;pjv=8.2;SND.step();play('p_jump',.5,rnd(.94,1.08));hud()}
$('bJump').addEventListener('pointerdown',e=>{e.preventDefault();hop()});$('bCr').addEventListener('pointerdown',e=>{e.preventDefault();setSt(1)});$('bPr').addEventListener('pointerdown',e=>{e.preventDefault();setSt(2)});
$('scope').addEventListener('pointerdown',e=>{e.preventDefault();setScope(!SCOPE)});
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='e')setScope(!SCOPE);if(k==='j')hop();else if(k==='c')setSt(1);else if(k==='z')setSt(2)});
function swapW(){if(state!=='play'||OWN().length<2)return;wi=nextW();fitGuns(P);if(!W[wi].zoom)setScope(false);cd=Math.min(cd,.15);SND.reload();toast(ico(W[wi].ic)+' '+W[wi].n);hud()}
/* ===== السكوب: بس مع القنّاصات. الكاميرا بتصير بعين المقاتل وبتقرّب عالهدف، وفي دايرة سودا وإشارة تصويب ===== */
let SCOPE=false,SC_T=null,SY=0,SPt=0,LTAP=0,LTX=0,LTY=0;
function setScope(v){const was=SCOPE;SCOPE=!!(v&&state==='play'&&W[wi].zoom);if(SCOPE&&!was){const t=SC_T,h=P.position;if(t){SY=Math.atan2(t.x-h.x,t.z-h.z);SPt=Math.atan2((t.y||0)+1.2-h.y-1.62,Math.max(1,dd(t,h)))}else{SY=Math.atan2(fx,fz);SPt=0}}$('scope').classList.toggle('on',SCOPE);sty('scopeov','display',SCOPE?'block':'none');
 if(SCOPE&&!SZW[wi])SZW[wi]=W[wi].zoom;cam.fov=SCOPE?55/SZW[wi]:55;cam.updateProjectionMatrix();if(SCOPE){SND.reload();txt('szl','×'+SZW[wi].toFixed(1));if(!setScope.hint){setScope.hint=1;if(tipOK('setScope.hint2'))toast('👆 اسحب عالشاشة لتصوّب · اضغط مرتين لتكبّر')}}}
/* زوم السكوب بالقرصة (وبعجلة الماوس): من ×1.5 لضعف زوم السلاح، وبينحفظ لكل سلاح */
/* ضغطتين عالشاشة: بتفتح السكوب، وإذا مفتوح بتكبّر درجة (وبعد الآخر بترجع للأول) */
function dtap(){if(state!=='play'||!W[wi].zoom)return;if(!SCOPE){setScope(1);return}const b=W[wi].zoom,c=SZW[wi]||b,L=[b,b*1.5,b*2.2],n=L.find(z=>z>c+.05)||b;scopeZoom(n/c)}
const SZW={};function scopeZoom(f){if(!SCOPE)return;const w=W[wi],z=clamp((SZW[wi]||w.zoom)*f,1.5,w.zoom*2.2);SZW[wi]=z;cam.fov=55/z;cam.updateProjectionMatrix();txt('szl','×'+z.toFixed(1))}
function scopeCam(){const h=P.position,sx=Math.sin(SY),sz=Math.cos(SY),c=Math.cos(SPt);
 cam.position.set(h.x+sx*.45,h.y+1.62,h.z+sz*.45);cam.lookAt(cam.position.x+sx*c*30,cam.position.y+Math.sin(SPt)*30,cam.position.z+sz*c*30)}
$('swap').addEventListener('pointerdown',e=>{e.preventDefault();swapW()});addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='q')swapW()});
$('jump').onclick=jump;$('gbomb').onclick=gateBomb;$('lure').onclick=lure;addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='b')gateBomb();if(k==='l')lure()});addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')jump()});
const view=$('wrap'),pts=new Map();let pinch=0;
/* ===== الكمبيوتر: كبسة يسار = إطلاق عالعدو يلي تحت الماوس، كبسة يمين واسحب = الكاميرا ===== */
const MA={on:false,x:0,y:0};addEventListener('mousemove',e=>{MA.x=e.clientX;MA.y=e.clientY},{passive:true});
function mouseTarget(range){if(!MA.on||SCOPE)return null;let best=null,bs=150;const v=new THREE.Vector3();
 for(const e of en){if(e.hp<=0)continue;const d=dd(e.g.position,P.position);if(d>range)continue;v.copy(e.g.position);v.y+=1.1;v.project(cam);if(v.z>1)continue;
  const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,m=Math.hypot(sx-MA.x,sy-MA.y);if(m<bs&&(heliOn()||sight(P.position,e.g.position,e.wc))){bs=m;best=e}}return best}
const mUp=e=>{if(e.pointerType==='mouse'&&e.button===0&&MA.on){MA.on=false;fb=false}};
view.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){setDesk(true);if(e.button===0){MA.on=true;MA.x=e.clientX;MA.y=e.clientY;fb=true;view.setPointerCapture(e.pointerId);return}}else if(e.pointerType==='touch')setDesk(false);/* أول إصبع بينزل = ما في ولا إصبع تاني عالشاشة: منمسح أي إصبع عالق (الجوال أحياناً ما بيبعت رفع الإصبع)، وإلا السحب بينحسب قرصة وما بتلف الكاميرا */if(e.isPrimary)pts.clear();{const t=performance.now();if(!pts.size&&t-LTAP<320&&Math.hypot(e.clientX-LTX,e.clientY-LTY)<45){LTAP=0;dtap()}else{LTAP=t;LTX=e.clientX;LTY=e.clientY}}pts.set(e.pointerId,[e.clientX,e.clientY]);view.setPointerCapture(e.pointerId);pinch=0});
view.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size===1&&SCOPE){const k=.0045/(SZW[wi]||1);SY-=dx*k;SPt=clamp(SPt-dy*k,-.6,.6)}else if(pts.size===1){CAMDT=performance.now();camYaw-=dx*.006;camPitch=clamp(camPitch+dy*.004,.1,1.35)}
 else{const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&d){if(SCOPE)scopeZoom(d/pinch);else camDist=clamp(camDist*pinch/d,11,30)}pinch=d}});
view.addEventListener('wheel',e=>{e.preventDefault();if(SCOPE)scopeZoom(e.deltaY<0?1.12:1/1.12);else camDist=clamp(camDist*(e.deltaY<0?.92:1.08),11,30)},{passive:false});
const ve=e=>{mUp(e);pts.delete(e.pointerId);pinch=0};for(const n of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(n,ve);
addEventListener('blur',()=>{pts.clear();MA.on=false});
for(const b of $('tools').children)b.addEventListener('pointerdown',e=>{e.preventDefault();setTool(b.dataset.t)});
addEventListener('keydown',e=>{const i='123456'.indexOf(e.key);if(i>=0&&e.key.length===1)setTool(Object.keys(TOOLS)[i])});

/* ===== التحديث ===== */
function turn(g,a,rate,dt){const d=Math.atan2(Math.sin(a-g.rotation.y),Math.cos(a-g.rotation.y));g.rotation.y+=d*Math.min(1,dt*rate)}
/* الكاميرا: تدور حول الهدف، السحب يغير الزاوية والقرص بإصبعين يغير البعد */
const CAM0={yaw:0,pitch:.82,dist:21.2};let camYaw=CAM0.yaw,camPitch=CAM0.pitch,camDist=CAM0.dist;
/* كاميرا قريبة ورا الكتف (زر 🎥): بتنحفظ، وبتبلّش أول ما المقاتل يوصل للأرض (الطيارة والمظلة بيضلّوا بالكاميرا البعيدة) */
const CAMN={dist:11,pitch:.38};let camNear=(()=>{try{return localStorage.getItem('mk_cam')==='n'}catch(e){return false}})(),camSet=false;
function camMode(){const n=camNear?CAMN:CAM0;camDist=n.dist;camPitch=n.pitch;camSet=true;const b=$('camB');if(b)b.classList.toggle('on',camNear)}
$('camB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();camNear=!camNear;try{localStorage.setItem('mk_cam',camNear?'n':'f')}catch(_){}
 if(state==='play')camMode();else $('camB').classList.toggle('on',camNear);toast(camNear?tl('🎥 كاميرا قريبة ورا الكتف','🎥 Close camera behind the shoulder'):tl('🎥 كاميرا بعيدة من فوق','🎥 Far camera from above'),1400)});
$('camB').classList.toggle('on',camNear);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function orbit(x,y,z,d,pitch,yaw,lift){const h=Math.cos(pitch)*d;cam.position.set(x+Math.sin(yaw)*h,y+Math.sin(pitch)*d,z+Math.cos(yaw)*h);if(lift){const f=lift*d*.5;cam.lookAt(x-Math.sin(yaw)*f,y+lift*2.2,z-Math.cos(yaw)*f)}else cam.lookAt(x,y,z)}
function follow(){if(state==='play'&&!camSet)camMode();if(SCOPE&&state==='play')return scopeCam();orbit(P.position.x-Math.sin(camYaw)*1.5,P.position.y+.5,P.position.z-Math.cos(camYaw)*1.5,camDist*(cam.aspect>1.3&&innerHeight<600?.72:1)*(heliOn()?1.35:gliderOn()?1.6:jetOn()?2.1:tankOn()?1.3:boatOn()?1.2:1)*(1-.35*clamp((.5-camPitch)/.4,0,1)),Math.max(camPitch,.16),camYaw,clamp((.5-camPitch)/.4,0,1));if(state==='menu')cam.rotateX(-.3)} /* بشاشة البداية: المقاتل بيطلع بنص الشاشة، مش ورا كرت المهمات */ /* لما تسحب لفوق تحت الزاوية العادية، الكاميرا بتنزل ورا المقاتل وبتتطلّع لقدّام عالأفق */
function jump(){if(state==='fall')return openChute();if(state!=='drop'||jumped||!plane||plane.position.x<-30)return;jumped=true;T=0;
 P.position.set(clamp(plane.position.x,-18,18),plane.position.y-1,DZ);P.visible=true;vfall=2;windT=0;state='fall';SND.wind();toast('🪂 افتح المظلة قبل ما توصل للأرض!')}
/* توجيه بالجويستيك وقت السقوط والمظلة (ما بتقدر تنزل جوّا القلعة) */
function steer(sp,dt){let mx=jx+((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),mz=jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);const l=Math.hypot(mx,mz);if(l<.15)return;
 if(l>1){mx/=l;mz/=l}const c=Math.cos(camYaw),s=Math.sin(camYaw),a=mx,b=mz;mx=a*c+b*s;mz=b*c-a*s;const p=P.position,nx=clamp(p.x+mx*sp*dt,-74,74),nz=clamp(p.z+mz*sp*dt,-74,74);
 if(!inFort({x:nx,z:nz})){p.x=nx;p.z=nz}turn(P,Math.atan2(mx,mz),4,dt)}
/* ===== الموت: الركب بتنطوي، وقعة لورا بعكس الطلقة، نطة خفيفة، بعدين رمشة وغيمة ===== */
function kill(g,keep){const u=g.userData,p=g.position;if(u.wear)u.wear.g.visible=false;
 g.rotation.order='YXZ';if(g!==P)g.rotation.y=Math.atan2(P.position.x-p.x,P.position.z-p.z)+rnd(-.3,.3);g.rotation.x=g.rotation.z=0;
 u.dying=true;u.ft=0;u.flash.visible=false;SND.die(g);if(g!==P){KILLS++;if(state==='play'||state==='hunt')dayAdd('kill',1);MS.kc=(MS.kc||0)+1}const an=pickDeath(g);if(an){g.rotation.y+=0;u.gun.visible=false;u.body.position.set(0,0,0);u.body.rotation.set(0,0,0)}
 dead.push({g,t:0,y:p.y,vy:0,side:rnd(-.25,.25),lift:g===P?.3:.45,keep,an,dur:an?u.sol.D.getClip().duration:0})}
function poof(x,z){spark(x,.7,z,0xf2f2f2,14,2.6,.55,2.4);spark(x,.5,z,0xb8b8b8,8,2,.5,1.8);tone(380,760,.12,.12,'sine')}
function deathUpdate(dt){for(let i=dead.length-1;i>=0;i--){const e=dead[i],g=e.g,u=g.userData,t=e.t+=dt,k=Math.min(1,dt*12);
 if(e.an){if(e.y>0){e.vy-=22*dt;e.y=Math.max(0,e.y+e.vy*dt)}g.position.y=e.y;
  if(!e.keep&&t>e.dur+.9){g.visible=Math.floor(t*12)%2===0;if(t>e.dur+1.5){poof(g.position.x,g.position.z);scene.remove(g);dead.splice(i,1)}}continue} /* الجندي الواقعي: حركة موت حقيقية من Mixamo */
 const bend=Math.min(1,t/.18),f=clamp((t-.12)/.42,0,1),fall=f*f;
 let tilt=fall*Math.PI/2;if(f>=1){const s=t-.54;tilt-=Math.max(0,Math.sin(s*14))*Math.exp(-s*6)*.22}
 g.rotation.x=-tilt;g.rotation.z=e.side*fall;
 u.legs.forEach((l,j)=>{l.hip.rotation.x+=(-.35-j*.3-l.hip.rotation.x)*k;l.knee.rotation.x+=(1.1+j*.2-l.knee.rotation.x)*k;l.ankle.rotation.x+=(.3-l.ankle.rotation.x)*k;l.hip.rotation.z=(j?1:-1)*.18*fall;l.ankle.rotation.z=0});
 u.body.position.y=-.3*bend*(1-fall);u.up.rotation.x+=(-.2*fall-u.up.rotation.x)*k;u.up.rotation.y=u.up.rotation.z=0;
 u.arms.rotation.x+=(-1.2*fall-u.arms.rotation.x)*Math.min(1,dt*8);u.arms.rotation.y=0;u.flash.visible=false;
 if(e.y>0){e.vy-=22*dt;e.y=Math.max(0,e.y+e.vy*dt)}g.position.y=e.y+e.lift*Math.sin(tilt);
 if(!e.keep&&t>1.6){g.visible=Math.floor(t*12)%2===0;if(t>2.2){poof(g.position.x,g.position.z);scene.remove(g);dead.splice(i,1)}}}}
/* ===== جنود واقعيين (Soldier.glb من أمثلة three.js) للمقاتل وللأعداء، مع حركات Mixamo من anims.json ===== */
let SRC=null;const CLIPS={},DEATHS=[],FOEMAT=new Map();
/* ===== مقاتل خاص لكل مرحلة (شخصيات Mixamo من المستخدم)، بينفتح مع مرحلته ===== */
const CHARS=[null,'c06','c35','ely','uriel','aj','pmm','surv','c19','c14','robot','guard','granny']; /* 11 حارس القلعة، 12 الجدّة الرياضية (Mixamo) · null = الجندي الأصلي (نفس شكل الأعداء بس بلا لون أحمر) */let CCL=null;
/* المراحل 11-13: جسم مقاتل من عنا وراس حيوان مصمّم بالكود (بلا ملفات من برّا) */
const BEAST={11:{k:'bear',c:2,fur:0x4b3020,muz:0xa77f58},12:{k:'wolf',c:6,r:.9,up:.1,fur:0x6f7178,muz:0xd8d2c6},13:{k:'lion',c:1,fur:0xc99440,muz:0xedd3a0,mane:0x7b4517}};
const CHPOOL=[0,1,2,3,4,5,6,7,8,9,11,12] /* بالدور؛ 10 = الروبوت للمرحلة 100 بس */,chOf=m=>beastOf(m)?beastOf(m).c:m>=100?10:CHPOOL[(m-1)%CHPOOL.length],MENUCH=9 /* شاشة البداية: الفأر البرتقالي (اختيار المالك، نفس صورة الكرت) */,wantChar=()=>state==='menu'?menuCh():chOf(mission),beastKey=()=>state==='menu'?'':beastOf(mission)?beastOf(mission).k+(GV.eq.g2?'G':''):'';
/* مقاتل الشاشة الرئيسية = مقاتل المرحلة يلي واصل إلها (بمراحل الحيوانات: الفأر) */
const menuCh=()=>{const m=Math.max(1,Math.min(CUR||1,99));return BEAST[m]?MENUCH:chOf(m)};
/* مخزن الشخصيات: منحمّل شخصية المرحلة الجاية من بكّير (وقت شاشة الفوز والبحث)، ومنعيد المحاولة إذا فشل التحميل */
const CHC={},CHL={};const curCh=()=>CHC[wantChar()]||null;
function loadChar(i,tries){if(!CHARS[i]||CHC[i]||CHL[i])return;CHL[i]=1;tries=tries||0;
 const fail=e=>{console.warn('char',CHARS[i],e);if(tries<4)setTimeout(()=>{CHL[i]=0;loadChar(i,tries+1)},1500*(tries+1));else CHL[i]=2};
 fetch('chars/'+CHARS[i]+'.glb').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(buf=>new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(t=>{if(t.map){t.map.encoding=THREE.LinearEncoding;t.map.needsUpdate=true}t.metalness=0;t.roughness=.85})}});
  m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);CHC[i]={scene:m,scale:2.2/(bb.max.y-bb.min.y),i};CHL[i]=0;
  /* منخلّي بالذاكرة بس الحالية والجاية */
  const keep=[wantChar(),chOf(mission+1)];for(const k in CHC)if(!keep.includes(+k)&&+k!==i)delete CHC[k]},fail)).catch(fail)}
/* نقل حركات الجندي لشخصية تانية.
   عظام الشخصيات معمولة بمحاور غير محاور الجندي (مثلاً الفخذ عند الجندي مدوّر 180° حول X وعندهم حول Z)،
   فإذا نسخنا الدوران كما هو بتلتف العظمة حول حالها: الفخذ بيبرم والخصر بينعصر.
   الحل: منحسب شو عمل الدوران بالنسبة للعالم عند الجندي، ومنطبّق نفس الشي على الشخصية بمحاورها هي:
   At = Wt(أب)⁻¹ · F · Ws(أب) · As · Ls⁻¹ · Ws(أب)⁻¹ · F⁻¹ · Wt(عظمة)
   W = الدوران بالعالم بوضعية الراحة، L = الدوران المحلي بالراحة، F = فرق الاتجاه بين الجسمين حول Y */
function restW(root){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),R={},v=new THREE.Vector3(),sc=new THREE.Vector3();
 root.traverse(o=>{if(o===root||!o.name)return;const M=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),PM=o.parent===root?new THREE.Matrix4():new THREE.Matrix4().multiplyMatrices(inv,o.parent.matrixWorld);
  const w=new THREE.Quaternion(),pw=new THREE.Quaternion();M.decompose(v,w,sc);PM.decompose(v,pw,sc);R[o.name]={w,pw,l:o.quaternion.clone(),M,PM}});return R}
function charFor(ch,m){if(ch.cl)return ch.cl;
 const S=restW(SRC.scene),T=restW(m),pos=(R,n)=>R[n]?new THREE.Vector3().setFromMatrixPosition(R[n].M):null,HIP='mixamorigHips';
 const a=pos(S,'mixamorigRightUpLeg').sub(pos(S,'mixamorigLeftUpLeg')),b=pos(T,'mixamorigRightUpLeg').sub(pos(T,'mixamorigLeftUpLeg'));
 const F=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(a.z,a.x)-Math.atan2(b.z,b.x)),Fi=F.clone().invert();
 const k=pos(T,HIP).y/pos(S,HIP).y,TPi=T[HIP]?new THREE.Matrix4().copy(T[HIP].PM).invert():null;
 const pre={},post={},ax={};
 for(const n in T){const s=S[n],t=T[n];if(!s)continue;
  /* الورك (أصل الهيكل) ما بياخد F: لازم الشخصية تدير وجهها متل الجندي بالضبط، والعظام تحته بتلحقه */
  pre[n]=n===HIP?t.pw.clone().invert().multiply(s.pw):t.pw.clone().invert().multiply(F).multiply(s.pw);
  post[n]=s.l.clone().invert().multiply(s.pw.clone().invert()).multiply(Fi).multiply(t.w);
  ax[n]=post[n].clone().invert()}
 const q=new THREE.Quaternion(),p=new THREE.Vector3();
 const tr=t=>{const pb=THREE.PropertyBinding.parseTrackName(t.name),n=pb.nodeName;if(!pre[n])return null;
  if(pb.propertyName==='quaternion'){const v=t.values.slice();for(let i=0;i<v.length;i+=4){q.fromArray(v,i).premultiply(pre[n]).multiply(post[n]);q.toArray(v,i)}return new THREE.QuaternionKeyframeTrack(t.name,t.times,v)}
  /* موضع الورك بس: من محاور الجندي للعالم، منكبّره على طول الشخصية، ومنرجّعه لمحاور الشخصية */
  if(pb.propertyName==='position'&&n===HIP&&TPi){const v=t.values.slice();for(let i=0;i<v.length;i+=3){p.fromArray(v,i).applyMatrix4(S[HIP].PM).multiplyScalar(k).applyMatrix4(TPi);p.toArray(v,i)}return new THREE.VectorKeyframeTrack(t.name,t.times,v)}
  return null};
 const f=c=>new THREE.AnimationClip(c.name,c.duration,c.tracks.map(tr).filter(Boolean));
 const ex={};for(const k in CLIPS)ex[k]=f(CLIPS[k]);return ch.cl={base:SRC.anims.map(f),extra:ex,ax,f}}
function unreal(g){const u=g.userData;if(!u.sol)return;if(u.sol.m.parent)u.sol.m.parent.remove(u.sol.m);u.sol.mx.stopAllAction();u.sol=null}
/* رقم نسخة الحركات: لازم يزيد مع كل تعديل على anims.json، لأن الجوال بيخزّنه يوم كامل */
const ANIMS_V=4;
/* إذا فشل تحميل الموديل (شبكة ضعيفة) منرجع نجرّب، وإلا بيضل المقاتل بالشكل البسيط القديم */
function loadSoldier(tries){tries=tries||0;const retry=e=>{console.warn('soldier',e);if(tries<5)setTimeout(()=>loadSoldier(tries+1),2500*(tries+1))};fetch('soldier.glb').then(r=>{if(!r.ok)throw new Error('model '+r.status);return r.arrayBuffer()}).then(buf=>{
 new THREE.GLTFLoader().parse(buf,'',gl=>{const m=gl.scene;
  m.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(t=>{if(t.map){t.map.encoding=THREE.LinearEncoding;t.map.needsUpdate=true}t.metalness=0;t.roughness=.85;t.needsUpdate=true})}});
  m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);
  const go=()=>{SRC={scene:m,anims:gl.animations,scale:2.2/(bb.max.y-bb.min.y)}};
  fetch('anims.json?v='+ANIMS_V).then(r=>r.ok?r.json():{}).then(js=>{for(const k in js){CLIPS[k]=THREE.AnimationClip.parse(js[k]);CLIPS[k].uuid=THREE.MathUtils.generateUUID(); /* بعض الحركات منسوخة بنفس الـuuid (الركض من المشي، Dying من Death)، والمكسر بيعتبرهن نفس الحركة: الإجرين كانوا يوقفوا بالمشي البطيء */if(js[k].root)CLIPS[k].root=js[k].root;if(/^(Death|Dying)/.test(k))DEATHS.push(k)}}).catch(e=>console.warn('anims',e)).finally(go)},retry)}).catch(retry)}
/* لون مختلف للأعداء لحتى ينعرفوا */
function foeMat(t,col){col=curTh==='moon'?({[TINT.rush]:0x3f8f55,[TINT.snip]:0x9be07a}[col]||0x7cd86a):col||0xb07468;if(Array.isArray(t))return t.map(x=>foeMat(x,col));let m=FOEMAT.get(t);if(!m)FOEMAT.set(t,m={});if(!m[col]){const c=t.clone();c.color.setHex(col);m[col]=c}return m[col]}
/* صندوق السلاح بإحداثياته هو، لنعرف وين مسكة الإيدين */
function localBox(q){q.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(q.matrixWorld).invert(),bb=new THREE.Box3(),tmp=new THREE.Box3(),M=new THREE.Matrix4();
 q.traverse(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();tmp.copy(o.geometry.boundingBox).applyMatrix4(M.multiplyMatrices(inv,o.matrixWorld));bb.union(tmp)}});return bb}
/* مسكة الإيدين عالسلاح: من صندوقه (الخلفية عالمقبض، والقدامية تحت السبطانة) */
function gripOf(u,q,i){const bb=localBox(q),len=bb.max.z-bb.min.z,cx=(bb.min.x+bb.max.x)/2,cy=bb.min.y+(bb.max.y-bb.min.y)*.45,gf=q.userData.gf||(i===0?[.3,.36]:[.22,.62]);
 const hh=bb.max.y-bb.min.y; /* البنادق: الكف بتلف القبضة ورا الزناد وتحته شوي، والإصبع بس عالزناد */
 return[i===0?new THREE.Vector3(cx,cy,bb.min.z+len*gf[0]):new THREE.Vector3(cx,cy-hh*.12,bb.min.z+len*(gf[0]-.06)),i===0?new THREE.Vector3(cx+.06*u.hand*-1,cy-.03,bb.min.z+len*gf[1]):new THREE.Vector3(cx,cy-.02,bb.min.z+len*gf[1])]}
/* الإكسسوارات بتنحط بجسم المقاتل (body)، وبتلحق عظمة الراس والضهر كل فريم، وحجمها من قياس راسه وكتافه */
const _wa=new THREE.Vector3(),_wb=new THREE.Vector3();
const wearKey=()=>JSON.stringify(WR.eq);
function wearMat(c){return new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:20,specular:0x222222})}
function buildWear(u,S){const g=new THREE.Group(),head=new THREE.Group(),torso=new THREE.Group();g.add(head,torso);u.body.add(g);
 const B=n=>S.m.getObjectByName('mixamorig'+n),hd=B('Head'),top=B('HeadTop_End'),la=B('LeftArm'),ra=B('RightArm'),sp=B('Spine2')||B('Spine1');
 S.m.updateMatrixWorld(true);const hh=hd&&top?hd.getWorldPosition(_wa).distanceTo(top.getWorldPosition(_wb)):.26,sw=la&&ra?la.getWorldPosition(_wa).distanceTo(ra.getWorldPosition(_wb)):.42;
 const M=(geo,c,x,y,z,par)=>{const o=new THREE.Mesh(geo,wearMat(c));o.position.set(x,y,z);o.castShadow=true;(par||head).add(o);return o},r=hh*.62;
 for(const w of wearOn()){
  if(w.id==='h1'){const o=M(new THREE.SphereGeometry(r,12,8,0,Math.PI*2,0,Math.PI*.55),0x4f5b32,0,hh*.08,0);o.scale.set(1.05,.9,1.12);M(new THREE.TorusGeometry(r*1.02,r*.07,4,16),0x3c4526,0,hh*.08,0).rotation.x=Math.PI/2}
  if(w.id==='h2'){M(new THREE.SphereGeometry(r*.95,12,8,0,Math.PI*2,0,Math.PI*.5),0x9c2f2a,0,hh*.12,0).scale.set(1,.75,1.05);M(new THREE.BoxGeometry(r*1.3,r*.08,r*.9),0x9c2f2a,0,hh*.13,r*.95)}
  if(w.id==='h3'){const o=M(new THREE.SphereGeometry(r*.95,12,8),0x6b1d2b,r*.1,hh*.32,0);o.scale.set(1.08,.3,1.05);o.rotation.z=-.25}
  if(w.id==='e1'){const z=r*.86,y=-hh*.08;[-1,1].forEach(k=>M(new THREE.BoxGeometry(r*.5,r*.26,r*.06),0x111111,k*r*.33,y,z));M(new THREE.BoxGeometry(r*1.4,r*.05,r*.05),0x222222,0,y+r*.08,z)}
  if(w.id==='b1'){M(new THREE.BoxGeometry(sw*.55,sw*.7,sw*.28),0x5a5a3a,0,-sw*.12,-sw*.36,torso);M(new THREE.BoxGeometry(sw*.57,sw*.18,sw*.3),0x46462c,0,sw*.2,-sw*.36,torso)}
  if(w.id==='v1'){const o=M(new THREE.CylinderGeometry(sw*.38,sw*.36,sw*.72,8,1,true),0x3d4630,0,-sw*.18,0,torso);o.scale.z=.72;o.material.side=THREE.DoubleSide}}
 /* لون اللبس: بيضرب بألوان المقاتل (أخف من اللون الصافي لحتى ما يضيع الموديل) */
 const ot=WARD.find(w=>w.id===WR.eq.outfit)||WARD[0],tc=new THREE.Color(ot.tint||0xffffff);
 S.m.traverse(o=>{if(!o.isMesh||o.material===GHOSTM||o.userData.ghost||o.userData.bst)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(mt=>{if(!mt.color)return;
  if(!mt.userData.c0)mt.userData.c0=mt.color.clone();mt.color.copy(mt.userData.c0).lerp(mt.userData.c0.clone().multiply(tc),.8);if(mt.emissive)mt.emissive.setHex(ot.glow||0)})});
 if(S.beast)head.scale.setScalar(1.3); /* فوق راس الحيوان (أكبر من راس الإنسان) */
 return {g,head,torso,sol:S,key:wearKey(),hh,hd,top,sp}}
function wearUpdate(u){const S=u.sol;if(!S)return;let W=u.wear;
 if(!W||W.sol!==S||W.key!==wearKey()){if(W&&W.g.parent)W.g.parent.remove(W.g);W=u.wear=buildWear(u,S)}
 W.g.visible=!u.dying;if(!W.hd)return;
 W.hd.getWorldPosition(_wa);if(W.top)W.top.getWorldPosition(_wb);else _wb.copy(_wa).y+=W.hh;_wa.add(_wb).multiplyScalar(.5);u.body.worldToLocal(_wa);W.head.position.copy(_wa);
 if(W.sp){W.sp.getWorldPosition(_wa);u.body.worldToLocal(_wa);W.torso.position.copy(_wa)}}
/* راس حيوان low-poly بيغطّي راس المقاتل، ملزوق بعظمة الراس فبيلحق الحركة، وكفوف عالإيدين */
function buildBeast(u,m,cf){const B=n=>m.getObjectByName('mixamorig'+n),hd=B('Head'),top=B('HeadTop_End');if(!hd)return null;m.updateMatrixWorld(true);
 const a=hd.getWorldPosition(new THREE.Vector3()),b=top?top.getWorldPosition(new THREE.Vector3()):a.clone().add(V(0,.3,0)),hh=a.distanceTo(b),r=hh*(cf.r||.8);
 const G=new THREE.Group(),fur=wearMat(cf.fur),muz=wearMat(cf.muz),blk=wearMat(0x151515),
  M=(geo,mt,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);o.castShadow=true;o.userData.bst=1;G.add(o);return o},S=(k,w,h)=>new THREE.SphereGeometry(k,w||10,h||8);
 M(S(r,12,10),fur,0,0,0,1,.95,1);
 [-1,1].forEach(k=>M(S(r*.1,6,5),blk,k*r*.36,r*.16,r*.86)); /* العيون */
 if(cf.k==='bear'){[-1,1].forEach(k=>{M(S(r*.3,8,6),fur,k*r*.66,r*.72,-r*.05,1,1,.6);M(S(r*.17,8,6),muz,k*r*.66,r*.72,r*.06,1,1,.4)});
  M(S(r*.46),muz,0,-r*.28,r*.78,1,.78,1);M(S(r*.15,8,6),blk,0,-r*.14,r*1.2,1.2,.85,1)}
 if(cf.k==='wolf'){[-1,1].forEach(k=>{const e=M(new THREE.ConeGeometry(r*.28,r*.75,4),fur,k*r*.48,r*.92,-r*.08);e.rotation.z=-k*.28;const i=M(new THREE.ConeGeometry(r*.15,r*.45,4),muz,k*r*.47,r*.86,r*.02);i.rotation.z=-k*.28});
  const sn=M(new THREE.CylinderGeometry(r*.2,r*.4,r*.95,8),fur,0,-r*.22,r*.98);sn.rotation.x=Math.PI/2;const jw=M(new THREE.CylinderGeometry(r*.16,r*.34,r*.8,8),muz,0,-r*.42,r*.9);jw.rotation.x=Math.PI/2;
  M(S(r*.13,8,6),blk,0,-r*.13,r*1.46,1.2,.9,1);[-1,1].forEach(k=>M(new THREE.ConeGeometry(r*.3,r*.6,5),muz,k*r*.78,-r*.35,r*.1).rotation.z=k*2.1)}
 if(cf.k==='lion'){const mn=wearMat(cf.mane);M(S(r*1.5,12,10),mn,0,-r*.05,-r*.32,1,1,.62);
  for(let i=0;i<12;i++){const t=i/12*Math.PI*2,c=M(new THREE.ConeGeometry(r*.3,r*.7,5),mn,Math.cos(t)*r*1.45,Math.sin(t)*r*1.4-r*.05,-r*.3);c.rotation.z=t-Math.PI/2}
  [-1,1].forEach(k=>{M(S(r*.2,8,6),fur,k*r*.64,r*.74,0,1,1,.6);M(S(r*.27),muz,k*r*.19,-r*.34,r*.8,1,.85,1)});M(S(r*.17,8,6),wearMat(0x5a2e22),0,-r*.12,r*1.08,1.3,.8,1);M(S(r*.16),muz,0,-r*.6,r*.66)}
 /* لزق الراس بعظمة الراس: الموضع بنص الراس، والاتجاه متل وجه المقاتل وقت وضعية الراحة */
 const c=a.clone().add(b).multiplyScalar(.5);c.y+=hh*(cf.up||-.04);hd.add(G);G.position.copy(hd.worldToLocal(c));
 const ws=new THREE.Vector3();hd.getWorldScale(ws);G.scale.setScalar(1/ws.x);G.userData.hd=hd;G.visible=false; /* الاتجاه بيتحدد بأول فريم متحرّك (beastFace) */
 /* كفوف: كرة بلون الفرو على كل إيد */
 for(const s of ['Left','Right']){const h=B(s+'Hand'),md=B(s+'HandMiddle1');if(!h||!md)continue;const hp=h.getWorldPosition(new THREE.Vector3()),mp=md.getWorldPosition(new THREE.Vector3()),L=hp.distanceTo(mp);
  const pw=new THREE.Mesh(S(L*.95,8,6),fur);pw.userData.bst=1;pw.castShadow=true;h.add(pw);pw.position.copy(h.worldToLocal(hp.lerp(mp,.75)));h.getWorldScale(ws);pw.scale.setScalar(.8/ws.x)}
 return G}
/* بعد أول تحديث للحركة: وجه الحيوان لقدّام متل جسم المقاتل (وضعية الراحة بالملف ممكن تكون مقلوبة) */
function beastFace(u,G){const hd=G.userData.hd,qb=new THREE.Quaternion(),qd=new THREE.Quaternion();u.body.updateMatrixWorld(true);hd.getWorldQuaternion(qb);u.body.getWorldQuaternion(qd);
 G.quaternion.copy(qb.invert().multiply(qd));G.userData.ok=1;G.visible=true}
/* مكان السلاح على جسم المقاتل نفسه: كعب البندقية عالكتف، والقاذف فوق الكتف. منحسبه مرة لكل سلاح ومقاتل (وضعية واقفة)، والإيدين بيلحقوه بالـ IK */
/* وقفة التصويب (من حركة Mixamo): الإيد اليمين عالزناد حد الكتف، الشمال لقدّام، والراس عالنيشان. بتنحط فوق حركة المشي للجسم الفوقاني بس */
function aimPose(m,clip){if(!clip)return null;const L=[];for(const t of clip.tracks){const pb=THREE.PropertyBinding.parseTrackName(t.name),b=m.getObjectByName(pb.nodeName);if(b&&pb.propertyName==='quaternion'&&/Shoulder|Arm|Hand/.test(pb.nodeName))L.push([b,new THREE.Quaternion().fromArray(t.values,t.values.length-4)])}return L.length?L:null}
const aimOK=(g,u,anyW)=>{const q=u.guns&&u.guns[u.w];return (anyW||u.w>=1)&&q&&q.visible&&u.hand<0&&!u.climb&&!u.ride&&!u.hang&&!u.swim&&!u.st&&!u.dying&&(u.pr||0)<.1&&!(g===P&&typeof held==='object'&&Object.values(held).some(o=>o.visible))};
/* أول مرة: منلف الضهر لحتى خط الإيدين (من الزناد للقدّامية) يطلّع لقدّام بالضبط متل السلاح */
function aimCal(g,S){const A=S.aim,b=S.b,sp=b.sp0||b.sp1;if(!A||A.cal||!sp||!b.lh||!b.rh)return;if(!A.find(([o])=>o===sp)){A.cal=1;return}const sv=A.map(([o])=>o.quaternion.clone());
 for(const [o,q] of A)o.quaternion.copy(q);g.updateMatrixWorld(true);const r=g.worldToLocal(b.rh.getWorldPosition(new THREE.Vector3())),l=g.worldToLocal(b.lh.getWorldPosition(new THREE.Vector3()));
 const ang=Math.atan2(l.x-r.x,l.z-r.z);A.forEach(([o],i)=>o.quaternion.copy(sv[i]));g.updateMatrixWorld(true);
 const e=A.find(([o])=>o===sp);if(e){const pw=sp.parent.getWorldQuaternion(new THREE.Quaternion()),gw=g.getWorldQuaternion(new THREE.Quaternion());
  const ax=new THREE.Vector3(0,1,0).applyQuaternion(gw).applyQuaternion(pw.clone().invert());e[1].premultiply(new THREE.Quaternion().setFromAxisAngle(ax,-ang))}A.cal=1}
function aimBlend(g,S,u,dt){if(!S.aim)return;const w=aimOK(g,u)?1:0;u.aw=(u.aw||0)+(w-(u.aw||0))*Math.min(1,dt*8);if(u.aw<.01)return;if(!S.aim.cal){g.updateMatrixWorld(true);aimCal(g,S)}
 for(const [o,q] of S.aim)o.quaternion.slerp(q,u.aw)}
/* منزيح السلاح نفسه (مش الحامل، لأنو الحامل بيرجع لمكانه كل فريم) بفرق بالعالم */
function gunNudge(u,q,dw){const par=q.parent;par.updateMatrixWorld(true);const a=par.worldToLocal(q.getWorldPosition(_v1).add(dw)).sub(q.position);q.position.add(a);if(u.flash&&u.flash.parent===par)u.flash.position.add(a);q.updateMatrixWorld(true)}
function gunFit(g,S,u){const i=u.w,q=u.guns[i],sb=u.hand<0?S.b.ra:S.b.la;if(!q||i<0||!sb||!q.visible)return;const k=(q.userData.real||'p')+i+S.ch;u.gfk=u.gfk||[];u.gfo=u.gfo||[];if(u.gfk[i]===k)return;
 if(u.climb||u.st||(u.cr||0)>.1||(u.pr||0)>.1||u.dying)return;
 if(u.gfo[i]){q.position.sub(u.gfo[i]);u.flash.position.sub(u.gfo[i]);u.gfo[i]=null}
 u.gfk[i]=k;
 if(i===0){const b=S.b;if(!b.la||!b.ra||!b.rf||!b.rh)return; /* المسدس: قدّام نص الصدر بمستوى الكتاف، والإيدين ممدودين عليه (مسكة بإيدين) */
  const A=u.arms,rx=A.rotation.x,ry=A.rotation.y,gx=u.gun.rotation.x;A.rotation.set(0,0,0);u.gun.rotation.x=0;g.updateMatrixWorld(true);const W=o=>o.getWorldPosition(new THREE.Vector3());
  const l=W(b.la),r=W(b.ra),al=r.distanceTo(W(b.rf))+W(b.rf).distanceTo(W(b.rh)),fw=new THREE.Vector3(0,0,1).transformDirection(q.matrixWorld).setY(0).normalize(); /* لقدّام = اتجاه السبطانة */
  const des=l.add(r).multiplyScalar(.5).addScaledVector(fw,al*.74);des.y-=al*.14;u.ag.worldToLocal(des);
  const st=q.localToWorld(S.grip[0][0].clone());u.ag.worldToLocal(st);
  const d=des.sub(st);q.position.add(d);u.flash.position.add(d);u.gfo[i]=d;A.rotation.set(rx,ry,0);u.gun.rotation.x=gx;g.updateMatrixWorld(true);return}
 const A=u.arms,rx=A.rotation.x,ry=A.rotation.y,gx=u.gun.rotation.x;A.rotation.set(0,0,0);u.gun.rotation.x=0;g.updateMatrixWorld(true);
 const sh=sb.getWorldPosition(new THREE.Vector3());u.ag.worldToLocal(sh);const bb=localBox(q),cx=(bb.min.x+bb.max.x)/2,cy=(bb.min.y+bb.max.y)/2,L=bb.max.z-bb.min.z;
 const st=i===1?new THREE.Vector3(cx,bb.min.y+(bb.max.y-bb.min.y)*.55,bb.min.z+L*.03):new THREE.Vector3(cx,cy,bb.min.z+L*.42);
 q.localToWorld(st);u.ag.worldToLocal(st);const sg=Math.sign(sh.x)||1;
 let des=i===1?new THREE.Vector3(sh.x-sg*.07,sh.y-.07,sh.z-.25) /* الأخمص مسنود عالكتف، مش قدّامه */:new THREE.Vector3(sh.x+sg*.07,sh.y+.16,sh.z-.02);
 if(i===1&&S.aim&&u.hand<0&&S.b.rh){aimCal(g,S);const sv=S.aim.map(([o])=>o.quaternion.clone());for(const [o,q] of S.aim)o.quaternion.copy(q);g.updateMatrixWorld(true); /* المقبض بكف الإيد اليمين متل وقفة التصويب */
  const h=S.b.rh,mid=h.getObjectByName(h.name+'Middle1'),hp=h.getWorldPosition(new THREE.Vector3());if(mid)hp.lerp(mid.getWorldPosition(new THREE.Vector3()),.6);
  u.ag.worldToLocal(hp);const gr=q.localToWorld(S.grip[i][0].clone());u.ag.worldToLocal(gr);des=hp;st.copy(gr);
  S.aim.forEach(([o],k)=>o.quaternion.copy(sv[k]));g.updateMatrixWorld(true)}
 const d=des.sub(st);q.position.add(d);u.flash.position.add(d);u.gfo[i]=d;
 A.rotation.set(rx,ry,0);u.gun.rotation.x=gx;g.updateMatrixWorld(true)}
function realify(g){const u=g.userData;if(u.sol||!SRC)return;const foe=g!==P,ch=!foe?curCh():null,src=ch||SRC;
 const m=THREE.SkeletonUtils.clone(src.scene);m.scale.setScalar(src.scale);m.rotation.y=Math.PI;
 m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=!foe;if(foe)o.material=foeMat(o.material,u.tint);else o.material=Array.isArray(o.material)?o.material.map(x=>x.clone()):o.material.clone()}});
 const keep=new Set();u.gun.traverse(o=>keep.add(o));keep.add(u.flash);if(!foe&&typeof held==='object')for(const n in held)held[n].traverse(o=>keep.add(o)); /* أدوات البحث والفاس لازم يضلّوا يبيّنوا بإيد المقاتل */
 g.traverse(o=>{if(o.isMesh&&!keep.has(o))o.visible=false});u.body.add(m); /* الجندي جوا جسم الشخصية، فبيلحق الجلوس والانبطاح والقفز */
 if(!u.gunShift){u.gunShift=1;if(u.gunBase){u.gun.position.copy(u.gunBase);u.gunBase.z-=.3;u.gunBase.y+=.05}u.gun.position.z-=.3;u.gun.position.y+=.05;u.flash.position.z-=.3;u.flash.position.y+=.05}
 const cc=ch?charFor(ch,m):null,mx=new THREE.AnimationMixer(m),A={};(cc?cc.base:SRC.anims).forEach(c=>A[c.name]=mx.clipAction(c));
 for(const k in CLIPS){const a=mx.clipAction(cc?cc.extra[k]:CLIPS[k]);if(DEATHS.includes(k)||k==='ClimbTop'||k==='ClimbDown'){a.setLoop(THREE.LoopOnce);a.clampWhenFinished=true}A[k]=a}
 ['Idle','Walk','Run','RWalk','RRun'].forEach(n=>{if(!A[n])return;A[n].play();A[n].time=Math.random()*A[n].getClip().duration;A[n].setEffectiveWeight(n==='Idle'?1:0)});
 const bone=n=>m.getObjectByName('mixamorig'+n),b={ra:bone('RightArm'),rf:bone('RightForeArm'),rh:bone('RightHand'),la:bone('LeftArm'),lf:bone('LeftForeArm'),lh:bone('LeftHand'),sp:bone('Spine2'),sp1:bone('Spine1'),sp0:bone('Spine'),hp:bone('Hips'),nk:bone('Neck'),hd:bone('Head'),lul:bone('LeftUpLeg'),ll:bone('LeftLeg'),lft:bone('LeftFoot'),rul:bone('RightUpLeg'),rl:bone('RightLeg'),rft:bone('RightFoot')};
 const rest=new Map();for(const k of ['lul','ll','lft','rul','rl','rft'])if(b[k])rest.set(b[k],b[k].quaternion.clone());
 const grip=u.guns.map((q,i)=>gripOf(u,q,i));
 u.sol={m,mx,A,b,rest,grip,D:null,dead:false,df:0,ch:ch?ch.i:-1,ax:cc?cc.ax:null,bk:foe?'':beastKey()};
 u.sol.aim=aimPose(m,cc?cc.extra.Aim:CLIPS.Aim);
 if(!foe&&beastOf(mission)){g.updateMatrixWorld(true);u.sol.beast=buildBeast(u,m,beastOf(mission))}
 /* ظل شفاف للاعب بيبين من ورا الحيطان، بدل ما الحيط يختفي */
 if(!foe){const gh=[];m.traverse(o=>{if(o.isSkinnedMesh&&!o.userData.ghost){const c=o.clone();c.material=GHOSTM;c.renderOrder=999;c.frustumCulled=false;c.castShadow=false;c.receiveShadow=false;c.visible=false;c.userData.ghost=1;gh.push([o,c])}});gh.forEach(([o,c])=>o.parent.add(c));u.sol.ghost=gh.map(a=>a[1])}}
const _q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_A=new THREE.Vector3(),_B=new THREE.Vector3(),_C=new THREE.Vector3(),_E=new THREE.Vector3(),_T=new THREE.Vector3(),_Pl=new THREE.Vector3(),_G=new THREE.Vector3();
/* لفّ عظمة بحيث يصير اتجاهها (من موقعها لموقع ابنها) نحو نقطة معينة */
function aimBone(b,from,to,dst){_v1.subVectors(to,from).normalize();_v2.subVectors(dst,from).normalize();_q.setFromUnitVectors(_v1,_v2);
 b.getWorldQuaternion(_q2);_q2.premultiply(_q);b.parent.getWorldQuaternion(_q);_q.invert();b.quaternion.copy(_q.multiply(_q2));b.updateMatrixWorld(true)}
/* IK بعظمتين: الكتف والكوع، لتوصل الإيد لمسكة السلاح */
function ik2(a,b,c,T,pole){a.getWorldPosition(_A);b.getWorldPosition(_B);c.getWorldPosition(_C);
 const l1=_A.distanceTo(_B),l2=_B.distanceTo(_C);_v1.subVectors(T,_A);let d=_v1.length();const n=_v1.normalize().clone();d=Math.min(Math.max(d,Math.abs(l1-l2)+1e-3),l1+l2-1e-3);
 const x=(l1*l1-l2*l2+d*d)/(2*d),y=Math.sqrt(Math.max(0,l1*l1-x*x));_v2.subVectors(pole,_A);_v2.addScaledVector(n,-_v2.dot(n)).normalize();
 _E.copy(_A).addScaledVector(n,x).addScaledVector(_v2,y);_T.copy(_A).addScaledVector(n,d);
 aimBone(a,_A,_B,_E);b.getWorldPosition(_B);c.getWorldPosition(_C);aimBone(b,_B,_C,_T)}
const WALKREF=2,RUNREF=4.8,UPV=new THREE.Vector3(0,1,0),LEGAX=new THREE.Vector3(1,0,0),_LX=new THREE.Vector3(),LEGAZ=new THREE.Vector3(0,0,1),_LZ=new THREE.Vector3(),PRN={az:-.25,y:.12,arm:-1.45,sp:-.3,sp2:-.25,nk:-.5,hd:-.4,spread:.25,kh:.6,knee:1,ft:0} /* وضعية الانبطاح: جسم لاصق بالأرض، صدر وراس مرفوعين، السلاح قدّام الكتف، إجرين مفتوحين وركبة مطوية */,SG={hip:-1,knee:1,foot:-1,spine:1};
function addRot(b,ax,a){if(!b||!a)return;_q.setFromAxisAngle(ax,a);b.quaternion.multiply(_q)}
/* حركة موت عشوائية من ملفات Mixamo */
function pickDeath(g){const S=g.userData.sol;if(!S||!DEATHS.length)return false;S.D=S.A[DEATHS[Math.floor(Math.random()*DEATHS.length)]];return true}
function solOne(g,dt){const u=g.userData,S=u.sol;if(!S||!g.parent)return;if(u.endS&&g===P){S.mx.update(dt);return} /* مشهد النهاية */const r=u.run||0,wR=Math.min(1,Math.max(0,(r-.55)*2.2)),wW=Math.min(1,r*3)*(1-wR),wI=Math.max(0,1-wW-wR),D=S.D;
 if(u.dying&&D){if(!S.dead){S.dead=true;S.df=0;D.reset();D.setEffectiveWeight(0);D.play()}S.df=Math.min(1,S.df+dt*7);
  D.setEffectiveWeight(S.df);if(S.A.RWalk)S.A.RWalk.setEffectiveWeight(0);if(S.A.RRun)S.A.RRun.setEffectiveWeight(0);if(S.A.Climb)S.A.Climb.setEffectiveWeight(0);if(S.A.ClimbTop)S.A.ClimbTop.setEffectiveWeight(0);if(S.A.ClimbDown)S.A.ClimbDown.setEffectiveWeight(0);S.A.Idle.setEffectiveWeight(wI*(1-S.df));S.A.Walk.setEffectiveWeight(wW*(1-S.df));S.A.Run.setEffectiveWeight(wR*(1-S.df));S.mx.update(dt);return}
 if(S.dead){S.dead=false;if(D)D.stop();S.D=null}
 let cl=0;if(S.A.Climb){const c=u.climb,k=Math.min(1,dt*12),an=c&&c.mode==='anim',wu=c?(an?(c.ph==='up'?1:0):(c.t/c.dur<.74?1:0)):0,wt=an&&c.ph==='top'?1:0,wd=an&&(c.ph==='turn'||c.ph==='down')?1:0;
  S.cu=(S.cu||0)+(wu-(S.cu||0))*k;S.ctp=(S.ctp||0)+(wt-(S.ctp||0))*(wt?1:k);S.cdn=(S.cdn||0)+(wd-(S.cdn||0))*k;S.A.Climb.setEffectiveWeight(S.cu);if(S.A.ClimbTop)S.A.ClimbTop.setEffectiveWeight(S.ctp);if(S.A.ClimbDown)S.A.ClimbDown.setEffectiveWeight(S.cdn);cl=S.cw=Math.min(1,S.cu+S.ctp+S.cdn)}
 /* الإجرين: سرعة خطواتها قد سرعة المشي الحقيقية (ما بتزحط)، ولما يمشي لورا وهو عم يصوّب لقدّام، الخطوات بتمشي بالعكس */
 {const rel=u.mrel||0,back=Math.abs(rel)>1.92,sg=back?-1:1,sp=u.spd||0;
  S.A.Walk.timeScale=sg*Math.min(2.2,Math.max(.5,sp/WALKREF));S.A.Run.timeScale=sg*Math.min(1.6,Math.max(.6,sp/RUNREF));
  const want=(wW+wR)>.05?(back?Math.atan2(Math.sin(rel-Math.PI),Math.cos(rel-Math.PI)):Math.max(-1.45,Math.min(1.45,rel))):0;
  u.lyaw=(u.lyaw||0)+(want-(u.lyaw||0))*Math.min(1,dt*10)}
 /* حامل سلاح (بارودة أو مسدس): مشية وركضة Mixamo بدل العاديين */
 {const rf=S.A.RWalk&&S.A.RRun&&aimOK(g,u,1)?1:0; /* المسدس كمان: ركضة Mixamo (ثابتة عالأرض) بدل الركضة القديمة المنطّطة */u.rfw=(u.rfw||0)+(rf-(u.rfw||0))*Math.min(1,dt*8);const k=u.rfw;
  if(S.A.RWalk){S.A.RWalk.setEffectiveWeight(wW*(1-cl)*k);S.A.RWalk.timeScale=S.A.Walk.timeScale*S.A.RWalk.getClip().duration/S.A.Walk.getClip().duration}
  if(S.A.RRun){S.A.RRun.setEffectiveWeight(wR*(1-cl)*k);S.A.RRun.timeScale=S.A.Run.timeScale*S.A.RRun.getClip().duration/S.A.Run.getClip().duration}
  S.A.Idle.setEffectiveWeight(wI*(1-cl));S.A.Walk.setEffectiveWeight(wW*(1-cl)*(1-k));S.A.Run.setEffectiveWeight(wR*(1-cl)*(1-k))}
 S.mx.update(u.dying?0:dt);
 if(!g.visible||u.dying)return;
 /* المشي والركض: الحوض بينزل نزلة ثابتة وناعمة لحتى تلمس الإجرين الأرض (بلا نطّ) */
 {const B=S.b,mv=(wW+wR)*(1-cl)*(1-(u.pr||0));if(B.hp&&B.lft&&B.rft&&!u.ride&&!u.hang&&!u.swim&&!u.climb){g.updateMatrixWorld(true);
  const sc=g.scale.y||1,fy=(Math.min(B.lft.getWorldPosition(_v1).y,B.rft.getWorldPosition(_v2).y)-g.position.y)/sc;
  if(mv<.05&&wI>.9)S.f0=S.f0==null?fy:S.f0+(fy-S.f0)*.1;
  S.pd=(S.pd||0)+(Math.max(0,Math.min(.3,fy-(S.f0??.1)))*mv-(S.pd||0))*Math.min(1,dt*2.5);
  if(S.pd>.005){const par=B.hp.parent;B.hp.getWorldPosition(_v1);_v1.y-=S.pd*sc;B.hp.position.copy(par.worldToLocal(_v1));B.hp.updateMatrixWorld(true)}}}
 /* الأعداء البعاد: بلا IK لتخفيف الحمل */
 if(g!==P&&dd(g.position,P.position)>(SCOPE?38*SZW[wi]:38))return;
 aimBlend(g,S,u,dt); /* بالسكوب منشوفهن من قريب: لازم الإيدين على السلاح */
 /* الحوض والإجرين بيلفّوا لجهة المشي، والصدر بيرجع يلف لجهة التصويب (موزّع عالضهر) */
 {const ly=(u.lyaw||0)*(1-cl)*(1-(u.pr||0))*(u.ride?0:1),B=S.b;if(Math.abs(ly)>.01&&B.hp&&B.sp0){rotW(B.hp,UPV,ly);rotW(B.sp0,UPV,-ly*.45);if(B.sp1)rotW(B.sp1,UPV,-ly*.3);if(B.sp)rotW(B.sp,UPV,-ly*.25)}}
 /* وضعيات من الكود فوق حركة المشي: جلوس، مشي محني، قفز، انبطاح */
 {const B=S.b,cr=u.cr||0,cw=u.cw||0,pr=u.pr||0,ar=u.air||0,ac=ar*(1-(S.cw||0));let hipA=(1.5*cr+.7*cw+1.0*ac)*(1-pr),kneeA=(2.2*cr+1.15*cw+1.6*ac)*(1-pr);if(u.ride){hipA=window.RH??.5;kneeA=window.RK??.7}if(u.hang){hipA=-.12;kneeA=.38} /* معلّق: الإجرين مدلّيين لورا شوي */
  if(pr>0&&!u.swim)S.rest.forEach((q,b)=>b.quaternion.slerp(q,pr*.92));
  const X=o=>{const c=S.ax&&o&&S.ax[o.name];return c?_LX.copy(LEGAX).applyQuaternion(c):LEGAX}, /* محور الجندي بمحاور هالشخصية */
   Z=o=>{const c=S.ax&&o&&S.ax[o.name];return c?_LZ.copy(LEGAZ).applyQuaternion(c):LEGAZ};
  if(u.hitT>0){u.hitT-=dt;const k=Math.sin(u.hitT/.2*Math.PI)*-.3;addRot(B.sp1,X(B.sp1),k);addRot(B.sp,X(B.sp),k*.6);addRot(B.hd,X(B.hd),k*.6)}
  for(const [a,b,c] of [[B.lul,B.ll,B.lft],[B.rul,B.rl,B.rft]]){addRot(a,X(a),SG.hip*hipA);addRot(b,X(b),SG.knee*kneeA);addRot(c,X(c),SG.foot*(kneeA-hipA)*.8)}
  if(u.ride){const sp=window.RS??-.55;addRot(B.lul,Z(B.lul),sp);addRot(B.rul,Z(B.rul),-sp)} /* عالحصان: الفخاد مفتوحة */
  if(pr>0){addRot(B.sp1,X(B.sp1),PRN.sp*pr);addRot(B.sp,X(B.sp),PRN.sp2*pr);addRot(B.nk,X(B.nk),PRN.nk*pr);addRot(B.hd,X(B.hd),PRN.hd*pr);
   /* الإجرين مفتوحين شوي، واليمين ركبتها مطوية لبرّا متل المنبطح الحقيقي */
   if(!u.swim){addRot(B.lul,Z(B.lul),PRN.spread*pr);addRot(B.rul,Z(B.rul),-PRN.spread*1.4*pr);addRot(B.rul,X(B.rul),SG.hip*PRN.kh*pr);addRot(B.rl,X(B.rl),SG.knee*PRN.knee*pr);addRot(B.lft,X(B.lft),PRN.ft*pr);addRot(B.rft,X(B.rft),PRN.ft*pr)}}}
 g.updateMatrixWorld(true);if(g===P){if(S.beast&&!S.beast.userData.ok)beastFace(u,S.beast);wearUpdate(u)}
 gunFit(g,S,u);
 if(g===P&&u.climb&&u.climb.mode!=='anim'&&u.climb.t/u.climb.dur<.86&&!((S.cw||0)>.5)){const b=S.b;[[b.la,b.lf,b.lh,1,0],[b.ra,b.rf,b.rh,-1,1]].forEach(([s,e,h,side,i])=>{if(!s)return;
   s.getWorldPosition(_Pl);_Pl.add(g.localToWorld(_v1.set(side*.5,-.6,-.5)).sub(g.position));ik2(s,e,h,u.climb.hands[i].clone(),_Pl.clone())});return}
 if(g===P&&u.hang&&GLD&&GLD.m){const b=S.b;if(u.gun)u.gun.visible=false;GLD.m.updateMatrixWorld(true);
  [[b.la,b.lf,b.lh,1],[b.ra,b.rf,b.rh,-1]].forEach(([sh,el,h,side])=>{if(!sh||!h)return;const T=GLD.m.localToWorld(new THREE.Vector3(side*.34,-.44,.5));
   sh.getWorldPosition(_Pl);_Pl.add(g.localToWorld(_v1.set(side*.6,-.2,-.35)).sub(g.position));ik2(sh,el,h,T,_Pl.clone())});return}
 /* أدوات البحث (معول، فاس، قنبلة، مفتاح…): الأداة بتنحط بكف الإيد الحقيقية، ووقت الضربة الدراع كلها بترفع معها */
 if(g===P&&typeof held==='object'){let t=null,tn;for(const n in held)if(held[n].visible){t=held[n];tn=n;break}
  if(t&&TGRIP[tn]){const b=S.b,R=u.hand<0?[b.ra,b.rf,b.rh,-1]:[b.la,b.lf,b.lh,1],[sh,,h,side]=R;if(!sh||!h)return;
   if(t.parent!==g){g.add(t);t.scale.setScalar(TGRIP[tn][2]||1)}
   let sw=(u.arms?u.arms.rotation.x:0)*1.25,ta=TGRIP[tn][1]+sw;
   if(state==='hunt'&&H&&H.swing>0&&(tn==='pick'||tn==='axe')){const ph=1-H.swing/.35,K=[0,.35,.65,1],AR=[0,-2.3,-.6,0],TA=[.55,-.5,2.3,.55],i=ph<K[1]?0:ph<K[2]?1:2,x=(ph-K[i])/(K[i+1]-K[i]),e=x*x*(3-2*x); /* ضربة: رفع فوق الراس، نزلة لقدّام عالأرض، ورجعة */
    sw=AR[i]+(AR[i+1]-AR[i])*e;ta=TA[i]+(TA[i+1]-TA[i])*e-.7}
   _v1.set(1,0,0).applyQuaternion(g.quaternion);if(sw)rotW(sh,_v1,sw);
   grasp(g,S,h,t,0,side);h.updateMatrixWorld(true);
   const mid=h.getObjectByName(h.name+'Middle1');h.getWorldPosition(_hp);if(mid)_hp.lerp(mid.getWorldPosition(_mp),.75);
   t.quaternion.setFromAxisAngle(_v2.set(1,0,0),ta);const G=TGRIP[tn][0];
   t.position.copy(g.worldToLocal(_hp)).sub(_v2.set(G[0],G[1],G[2]).multiplyScalar(t.scale.x).applyQuaternion(t.quaternion));t.updateMatrixWorld(true);return}}
 const q=u.guns[u.w],gp=S.grip[u.w],b=S.b;if(!q||!gp||!q.visible)return;
 /* بوقفة التصويب: البارودة بتلحق كف الإيد اليمين (مش العكس)، والإيد الشمال بتمسك مقدّمتها */
 if(u.w===0&&b.la&&b.ra&&b.rf&&b.rh&&q.parent&&!u.climb&&!u.st&&(u.pr||0)<.1){ /* المسدس بإيدين: قدّام نص الصدر بمستوى الكتاف، بيلحق الجسم بكل فريم */
  g.updateMatrixWorld(true);b.la.getWorldPosition(_hp);b.ra.getWorldPosition(_mp);const al=S.alr||(S.alr=_mp.distanceTo(b.rf.getWorldPosition(_v1))+_v1.distanceTo(b.rh.getWorldPosition(_v2)));
  _hp.add(_mp).multiplyScalar(.5).addScaledVector(_v1.set(0,0,1).transformDirection(q.matrixWorld),al*.58);_hp.y-=al*.14;
  gunNudge(u,q,_hp.sub(q.localToWorld(_v2.copy(gp[0]))))}
 if((u.aw||0)>.02&&u.hand<0&&b.ra&&b.la&&q.parent){ /* وقفة التصويب: أخمص البارودة مسنود بجيبة الكتف اليمين، والإيدين بيمسكوها من مطرحها */
  if(!q.userData.butt){const bb=localBox(q);q.userData.butt=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.min.y+(bb.max.y-bb.min.y)*.62,bb.min.z)}
  g.updateMatrixWorld(true);b.ra.getWorldPosition(_hp);b.la.getWorldPosition(_mp);_hp.lerp(_mp,.22);_hp.y-=.05;
  gunNudge(u,q,_hp.sub(q.localToWorld(_v2.copy(q.userData.butt))).multiplyScalar(u.aw))}
 /* الإيد الخلفية على المقبض حسب الجهة اللي فيها السلاح */
 const rear=u.hand<0?[b.ra,b.rf,b.rh,-1]:[b.la,b.lf,b.lh,1],front=u.hand<0?[b.la,b.lf,b.lh,1]:[b.ra,b.rf,b.rh,-1];
 [[0,rear],[1,front]].forEach(([k,[s,e,h,side]])=>{if(!s)return;const T=q.localToWorld(_G.copy(gp[k]));
  s.getWorldPosition(_Pl);if(k===1)reach(S,s,e,h,T,q.localToWorld(_v2.copy(gp[0])));_Pl.add(g.localToWorld(_v1.set(side*.45,-.7,-.3)).sub(g.position));const pole=_Pl.clone();ik2(s,e,h,T.clone(),pole);
  if(g===P||dd(g.position,P.position)<(SCOPE?16*SZW[wi]:16)){grasp(g,S,h,q,k,side);
   /* الكف (مش المعصم) لازم تكون على السلاح: منقيس وين صارت نص الكف ومنزيح المعصم بالفرق */
   const mid=h.getObjectByName(h.name+'Middle1');if(mid){h.updateMatrixWorld(true);h.getWorldPosition(_hp).lerp(mid.getWorldPosition(_mp),.6);const dl=_G.copy(T).sub(_hp);
    if(dl.lengthSq()>1e-4){h.getWorldPosition(_hp).add(dl);ik2(s,e,h,_hp.clone(),pole);grasp(g,S,h,q,k,side)}}}})}
/* إذا المسكة القدامية أبعد من طول الإيد، منقرّبها عالسبطانة باتجاه المقبض لحتى ما تنمط الإيد عالفاضي */
function reach(S,s,e,h,T,T0){if(!S.al)S.al=s.getWorldPosition(_A).distanceTo(e.getWorldPosition(_B))+_B.distanceTo(h.getWorldPosition(_C));const R=S.al*.94;
 s.getWorldPosition(_A);if(_A.distanceTo(T)<=R)return;_v1.subVectors(T0,T);const a=_v1.lengthSq(),_d=_v2.subVectors(T,_A),bq=2*_d.dot(_v1),c=_d.lengthSq()-R*R,D=bq*bq-4*a*c;
 const t=D<0?.85:Math.min(.85,Math.max(0,(-bq-Math.sqrt(D))/(2*a)));T.addScaledVector(_v1,t)}
/* الكف والأصابع: الأصابع بتلف حوالين السلاح، والإبهام لقدّام */
const _gx=new THREE.Vector3(),_gy=new THREE.Vector3(),_gz=new THREE.Vector3(),_in=new THREE.Vector3(),_fd=new THREE.Vector3(),_hp=new THREE.Vector3(),_mp=new THREE.Vector3(),_tp2=new THREE.Vector3(),_pn=new THREE.Vector3(),_gq=new THREE.Quaternion();
function rotW(b,ax,a){_q.setFromAxisAngle(ax,a);b.getWorldQuaternion(_q2);_q2.premultiply(_q);b.parent.getWorldQuaternion(_q);_q.invert();b.quaternion.copy(_q.multiply(_q2));b.updateMatrixWorld(true)}
function grasp(g,S,h,q,k,side){const nm=h.name,F=n=>h.getObjectByName(nm+n),mid=F('Middle1'),th=F('Thumb1');if(!mid||!th)return;
 q.getWorldQuaternion(_gq);_gx.set(1,0,0).applyQuaternion(_gq);_gy.set(0,1,0).applyQuaternion(_gq);_gz.set(0,0,1).applyQuaternion(_gq);
 h.getWorldPosition(_hp);(S.b.sp||g).getWorldPosition(_in);_in.sub(_hp);_in.addScaledVector(_gz,-_in.dot(_gz)).normalize(); /* لجوّا: من السلاح لصدر المقاتل */
 if(k===0)_fd.copy(_in).addScaledVector(_gy,-.35).addScaledVector(_gz,.25).normalize(); /* الخلفية: الأصابع بتلف المقبض لجوّا */
 else _fd.copy(_in).multiplyScalar(-.7).addScaledVector(_gy,.75).normalize(); /* القدامية: الكف تحت السبطانة والأصابع طالعة من برّا */
 aimBone(h,_hp,mid.getWorldPosition(_mp),_mp.copy(_hp).add(_fd));
 /* لفّة حوالين محور الأصابع لحتى الإبهام يطلّع لقدّام */
 th.getWorldPosition(_tp2).sub(_hp);_tp2.addScaledVector(_fd,-_tp2.dot(_fd));_v1.copy(_gz).addScaledVector(_fd,-_gz.dot(_fd));
 if(_tp2.lengthSq()>1e-8&&_v1.lengthSq()>1e-8){_tp2.normalize();_v1.normalize();const an=Math.atan2(_pn.crossVectors(_tp2,_v1).dot(_fd),_tp2.dot(_v1));rotW(h,_fd,an)}
 /* ثني الأصابع باتجاه الكف (الإيد اليمين عكس الشمال) */
 mid.getWorldPosition(_mp);th.getWorldPosition(_tp2);_fd.subVectors(_mp,_hp).normalize();_tp2.sub(_hp);_pn.crossVectors(_fd,_tp2).normalize().multiplyScalar(side<0?-1:1);
 for(const f of ['Index','Middle','Ring','Pinky'])for(let j=1;j<=3;j++){const b=F(f+j),c=F(f+(j+1));if(!b||!c)continue;b.getWorldPosition(_A);c.getWorldPosition(_B);_v1.subVectors(_B,_A).normalize();
  _v2.crossVectors(_v1,_pn);if(_v2.lengthSq()<1e-8)continue;rotW(b,_v2.normalize(),[.9,1.1,.7][j-1])}
 const t2=F('Thumb2'),t3=F('Thumb3');if(t2&&t3){t2.getWorldPosition(_A);t3.getWorldPosition(_B);_v1.subVectors(_B,_A).normalize();_v2.crossVectors(_v1,_pn);if(_v2.lengthSq()>1e-8)rotW(t2,_v2.normalize(),.4)}}
loadChar(menuCh()); /* منبلّش نحمّل مقاتل شاشة البداية فوراً مع فتح الصفحة */
const _real=new Set();
function solUpd(dt){if(!SRC)return;{const u=P.userData,c=curCh(),want=c?c.i:-1;if(u.sol&&!u.dying&&(u.sol.ch!==want||u.sol.bk!==beastKey()))unreal(P);if(!c)loadChar(wantChar())}realify(P);for(const e of en)realify(e.g);for(const g of FRIENDS)realify(g);
 _real.clear();_real.add(P);for(const e of en)_real.add(e.g);for(const g of FRIENDS)_real.add(g);for(const e of dead)_real.add(e.g);
 /* الحركات للبعاد: العدو البعيد ما بيبيّن تفاصيل حركته، فمنحدّثه كل 2 أو 3 فريمات (بنفس الوقت الكلي). بيوفّر شغل المعالج عالموبايلات */
 const pp=P.position;for(const g of _real){const u=g.userData;if(g===P||u.dying||!u.sol){u.adt=0;solOne(g,dt);continue}
  const d=Math.hypot(g.position.x-pp.x,g.position.z-pp.z),k=d>45?3:d>24?2:1;u.adt=(u.adt||0)+dt;if(u.lodI==null)u.lodI=Math.floor(Math.random()*6);
  if(k===1||(FR+u.lodI)%k===0){solOne(g,Math.min(u.adt,.2));u.adt=0}}}
/* القطع الصغيرة كتير (براغي، حجار، دواير عالأرض) ظلها ما بيبين بس بتكلّف رسمة زيادة بممر الظل */
const _ps=new THREE.Vector3();
function pruneShadows(){scene.traverse(o=>{if(!o.isMesh||o.userData.sp||o.isSkinnedMesh)return;o.userData.sp=1;if(!o.castShadow)return;const g=o.geometry;
 if(g.type==='CircleGeometry'||g.type==='PlaneGeometry'){o.castShadow=false;return}
 if(!g.boundingSphere)g.computeBoundingSphere();o.getWorldScale(_ps);if(g.boundingSphere.radius*Math.max(_ps.x,_ps.y,_ps.z)<.3)o.castShadow=false})}
function effects(dt){solUpd(dt);expUpdate(dt);if(++suvN%45===0){stoneUV();natureTex();pruneShadows()}
 for(let i=fxs.length-1;i>=0;i--){const q=fxs[i],p=q.m.position;q.t-=dt;q.vy-=9*dt;p.x+=q.vx*dt;p.y=Math.max(.05,p.y+q.vy*dt);p.z+=q.vz*dt;if(q.t<=0){scene.remove(q.m);fxs.splice(i,1)}}
 deathUpdate(dt);
 const cs=Math.cos(camYaw),sn=Math.sin(camYaw);
 {const cx=cam.position.x,cz=cam.position.z,px=P.position.x,pz=P.position.z,vx=px-cx,vz=pz-cz,L2=vx*vx+vz*vz||1,k=Math.min(1,dt*6);
 /* الشجرة بتشف بس إذا كانت فعلاً مسكّرة عالمقاتل (عالخط بين الكاميرا وبينه)، وما بتختفي: بتضل أغصانها مبينة */
 for(const t of trees){if(!t.g.visible)continue;let u=((t.x-cx)*vx+(t.z-cz)*vz)/L2;const ex=cx+vx*u-t.x,ez=cz+vz*u-t.z,hide=uv||(u>(camNear?-.05:.15)&&u<.97&&ex*ex+ez*ez<(camNear?2.9*2.9:2.2*2.2)); /* الكاميرا القريبة: حتى الشجرة يلي لازقة بالكاميرا بتشف، وأكتر */
  const to=hide?(camNear?.22:.5):1;t.fa=t.fa===undefined?1:t.fa+(to-t.fa)*k;if(Math.abs(t.fa-to)<.01)t.fa=to;for(const mm of t.mats||[t.mat]){mm.opacity=t.fa;mm.depthWrite=t.fa>.99}}}
 fortFade();
 sun.position.set(P.position.x+16,32,P.position.z+10);sun.target.position.set(P.position.x,0,P.position.z);
}
/* ===== مشهد شاشة البداية: المقاتل بيتمشّى بالساحة، بيوقف، بيدير وبيطخ رشقات، والكاميرا بتلف حواليه ===== */
const DM={ph:'walk',t:0,tx:0,tz:21,cd:0,fx:0,fz:-1,run:false,init:false};
function demoNext(){for(let i=0;i<60;i++){const x=rnd(-7,7),z=rnd(13,23);if(free(x,z,1)&&Math.hypot(x-P.position.x,z-P.position.z)>3){DM.tx=x;DM.tz=z;break}}DM.ph='walk';DM.run=Math.random()<.45}
function demoTick(dt){const u=P.userData,p=P.position;
 {const mc=menuCh();P.visible=!CHARS[mc]||!!CHC[mc]||CHL[mc]===2} /* بشاشة البداية ما منفرجي غير الفأر: لحد ما يتحمّل المقاتل مخفي (وإذا فشل تحميله كلياً منرجع للجندي) */
 if(!DM.init){DM.init=true;p.set(0,0,21);wi=3;fitGuns(P);camDist=9;camPitch=.1;DM.ct=0;demoNext()}
 arm(P,1);
 if(DM.ph==='walk'){const dx=DM.tx-p.x,dz=DM.tz-p.z,d=Math.hypot(dx,dz);
  if(d<.3){DM.ph='fire';DM.t=rnd(1.3,2.2);const a=rnd(-Math.PI,Math.PI);DM.fx=Math.sin(a);DM.fz=Math.cos(a)}
  else{const ox=p.x,oz=p.z,st=Math.min(d,(DM.run?5.5:2.6)*dt);p.x+=dx/d*st;p.z+=dz/d*st;push(p,BODY);turn(P,Math.atan2(dx,dz),10,dt);
   if(Math.hypot(p.x-ox,p.z-oz)<st*.3)demoNext()}} /* علق بشي؟ منروح لمطرح تاني */
 else{DM.t-=dt;DM.cd-=dt;const want=Math.atan2(DM.fx,DM.fz),df=Math.atan2(Math.sin(want-P.rotation.y),Math.cos(want-P.rotation.y));turn(P,want,12,dt);
  if(DM.cd<=0&&Math.abs(df)<.25){shoot(p,DM.fx,DM.fz,true,1,.05,null,0);DM.cd=.12;u.ft=.05;SND.shot(1,.45)}
  if(DM.t<=0)demoNext()}
 anim(P,dt,false);
 /* الرصاص (بالقايمة ما في أعداء): بيمشي وبيضرب بالحيطان وبيطلع شرار */
 for(let i=bul.length-1;i>=0;i--){const b=bul[i],q=b.m.position;b.t-=dt;let hit=b.t<=0;const n=Math.ceil(34*dt/.25)||1;
  for(let k=0;k<n&&!hit;k++){q.x+=b.vx*dt/n;q.z+=b.vz*dt/n;if(blocked(b,q.x,q.z)){hit=true;spark(q.x,q.y,q.z,0xd8c9a0,6,2.5,.3)}}
  if(hit){scene.remove(b.m);bul.splice(i,1)}}
 DM.ct+=dt;camYaw=CAM0.yaw+Math.sin(DM.ct*.18)*.75;follow()} /* الكاميرا بتتمايل يمين وشمال من جهة الطريق، لحتى ما تفوت بالشجر */
function update(dt){
 effects(dt);wxTick(dt);
 birdT-=dt;if(birdT<=0){if(WX!=='night'&&WX!=='storm')SND.bird();birdT=rnd(2.5,7)}
 if(plane){plane.position.x+=(state==='drop'&&!jumped?13:state==='drop'&&T<4?22:30)*dt;for(const p of plane.userData.props)p.rotation.x+=dt*35;if(plane.userData.ro)spinHeli(plane,dt);
  engineVol(.28*Math.max(0,1-Math.abs(plane.position.x)/110));if(plane.position.x>120){scene.remove(plane);plane=null;engineStop()}}
 if(state==='menu'&&$('intro').style.display==='block'){demoTick(dt);return}
 if(state==='menu'||state==='over'){if(!P.userData.dying)anim(P,dt,false);follow();return}
 evFog(dt);
 if(state==='adwait')return;
 if(state==='ending'){endTick(dt);return}
 if(hole){hole.t+=dt;hole.glow.scale.x=hole.glow.scale.z=1+Math.sin(hole.t*5)*.22;hole.beam.visible=state!=='dive'}
 if(EV){if(EV.ph==='go')evLeave(dt);else if(EV.ph==='in'||EV.ph==='wait'||EV.ph==='hold')evTick(dt)}
 if(TRV&&TRV.ph==='go')trLeave(dt);
 if(state==='trride'){trRideTick(dt);return}if(state==='trin'){trArrive(dt);return}
 if(state==='evac'){evRide(dt);return}if(state==='evin'){evArrive(dt);return}
 if(state==='hfly'){T+=dt;const h=TW.heli,e=Math.max(0,T-.6);spinHeli(h,dt*1.6);h.position.y+=dt*(e>0?Math.min(9,e*7):0);h.position.z-=dt*Math.min(22,e*e*6);h.rotation.z=Math.min(.18,e*.1);
  orbit(h.position.x,h.position.y,h.position.z,camDist*1.4,.35,camYaw);
  if(T>3.4){try{engineStop()}catch(e){}if(UNL)mission++;UNL=false;state='adwait';lvAd(mission,()=>startMission())}return} /* الهليكوبتر بتطير فيك من سطح العمارة */
 if(state==='dive'){T+=dt;const h=hole.m.position;P.position.x+=(h.x-P.position.x)*Math.min(1,dt*9);P.position.z+=(h.z-P.position.z)*Math.min(1,dt*9);
  P.position.y=T<.3?Math.sin(T/.3*Math.PI)*1.2:-(T-.3)*5;P.rotation.y+=dt*11;anim(P,dt,false);orbit(h.x,.5,h.z-1.5,camDist*.8,camPitch,camYaw);
  if(T>1.1){if(UNL)mission++;UNL=false;state='adwait';lvAd(mission,()=>startMission())}return} /* إعلان بين المراحل (CrazyGames بس، وهو بيقرر إذا في) */
 if(state==='fall'){vfall=Math.min(17,vfall+16*dt);P.position.y-=vfall*dt;P.rotation.x=.75+Math.sin(P.position.y*.35)*.12;P.rotation.z=Math.sin(P.position.y*.22)*.25;anim(P,dt,false);
  windT-=dt;if(windT<=0){SND.wind();windT=.45}
  steer(3,dt);sty('jump','display','flex');
  /* أول مرة (وقت التعليم): ما منعاقب اللاعب الجديد، منفتحله المظلة لحالها قبل الأرض */
  if(TU&&TU.on&&P.position.y<7){openChute();toast(tl('🪂 فتحنالك المظلة هالمرة · بالمرة الجاية افتحها إنت!','🪂 We opened your parachute this time · next time it is up to you!'),2600);return}{const h=Math.max(0,Math.ceil(P.position.y));txt('jump','🪂 افتح المظلة · '+h+'م');$('jump').classList.toggle('warn',h<12)}
  if(P.position.y<=0){P.position.y=0;state='play';P.rotation.x=P.rotation.z=0;clearSky();push(P.position,BODY);sty('jump','display','none');$('jump').classList.remove('warn');
   hp=Math.max(1,hp-Math.round(MAXHP()/2));shakeT=.7;SND.land();SND.hurt();spark(P.position.x,.2,P.position.z,0x9a8458,40,6,1);toast('💥 ما فتحت المظلة! وقعت وخسرت نص صحتك');hud();follow();return}
  orbit(P.position.x,P.position.y,P.position.z-1,camDist*.75,clamp(camPitch+.2,.4,1.35),camYaw);return}
 if(state==='drop'){
  if(!jumped){
   if(plane.position.x>=30){jump();return}
   else{const far=cam.aspect<1?1.55:1;sty('jump','display',plane.position.x>=-30?'flex':'none');
    orbit(plane.position.x,plane.position.y-1,DZ,34*far*camDist/CAM0.dist,clamp(.2+camPitch-CAM0.pitch,-.15,1.2),.49+camYaw);return}}
  T+=dt;P.position.y=Math.max(0,P.position.y-(P.position.y>24?11:6.5)*dt);steer(4.5,dt);P.rotation.z=Math.sin(T*2)*.08;anim(P,dt,false);
  chute.position.copy(P.position);chute.rotation.z=P.rotation.z;
  if(P.position.y<=0){state='play';P.rotation.z=0;clearSky();push(P.position,BODY);scene.remove(chute);chute=null;SND.land();spark(P.position.x,.2,P.position.z,0x9a8458,18,3,.7);toast('🎯 '+NAMES[(mission-1)%3])}
  follow();return}
 if(state==='brief'){anim(P,dt,false);follow();return}
 if(state==='won'){anim(P,dt,false);if(TW)towerWin(dt);if(TRN)trainWin(dt);follow();return}
 /* اللاعب */
 let mx=jx+((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),mz=jy+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);if(SCOPE)mx=mz=0;const ml=Math.hypot(mx,mz);
 if(ml>1){mx/=ml;mz/=ml}
 if(P.userData.climb){climbUpdate(dt);mx=mz=0}
 if(CAR&&CAR.on){carDrive(dt,mx,mz);mx=mz=0}
 if(horseOn()){horseDrive(dt,mx,mz);mx=mz=0}else horseIdle(dt);
 if(heliOn()){heliFly(dt,mx,mz);mx=mz=0}
 if(gliderOn()){gliderFly(dt,mx,mz);mx=mz=0}
 if(jetOn()){jetFly(dt,mx,mz);mx=mz=0}
 if(tankOn()){tankDrive(dt,mx,mz);mx=mz=0}
 if(boatOn()){boatDrive(dt,mx,mz);mx=mz=0}
 if(TRN&&TRN.drive){mx=mz=0}
 /* الحركة بالنسبة لاتجاه الكاميرا */
 {const c=Math.cos(camYaw),s=Math.sin(camYaw),a=mx,b=mz;mx=a*c+b*s;mz=b*c-a*s}const ox=P.position.x,oz=P.position.z,sp=(P.userData.swim?3.2:[7,3.6,1.8*(1+.4*((typeof PK==='object'&&PK&&PK.crawl)||0))][P.userData.st||0])*spdM();P.position.x+=mx*sp*dt;P.position.z+=mz*sp*dt;
 if(!P.userData.climb&&!(CAR&&CAR.on)&&!horseOn()&&!heliOn()&&!jetOn()&&!tankOn()&&!boatOn()&&!gliderOn()){if(state==='play'&&(P.position.y>0||pjv>0)){pjv-=(curTh==='moon'?9:24)*dt;P.position.y=Math.max(0,P.position.y+pjv*dt);if(!P.position.y)pjv=0}push(P.position,BODY)}
 /* عند الانزلاق على حاجز يلتفت الجسم نحو اتجاه الحركة الفعلي */
 let hx=P.position.x-ox,hz=P.position.z-oz;if(Math.hypot(hx,hz)<dt){hx=mx;hz=mz}
 const moving=!P.userData.climb&&ml>.15;
 if(state==='hunt'){if(moving){turn(P,Math.atan2(hx,hz),14,dt)}swimTick(dt);huntMove(dt,moving);if(intoHole())return;hud();follow();return}
 if(state==='portal'){if(moving)turn(P,Math.atan2(hx,hz),14,dt);anim(P,dt,false);if(P.userData.step)SND.step();medUpdate(dt);hud();follow();
  if(hole&&dd(P.position,hole.m.position)<1.5){state='dive';T=0;SND.chute()}return}
 INV-=dt;swimTick(dt);const firing=!CHOP&&!MCB.blk&&!(MCB.sw>0)&&!P.userData.climb&&!P.userData.swim&&!jetOn()&&!tankOn()&&!gliderOn()&&(fb||K[' ']);shotT=firing?0:shotT+dt;
 const around=nextTo(P.position);covered=!moving&&!CHOP&&shotT>.25&&around.length>0&&!P.userData.climb;
 /* الهدف: أول شي العدو يلي الطلقة بتوصله فعلاً. يلي ورا أكياس رمل (والأكياس مش حدّك) بس إذا ما في غيره */
 let tg=null,te=null,bd=W[wi].range||24,tb=null,bb=bd;{const ov=nextTo(P.position);
  for(const e of en){const d=dd(e.g.position,P.position);if(d>=bd&&d>=bb||!(heliOn()||sight(P.position,e.g.position,e.wc)))continue;
   if(e.wc||e.g.position.y>1||lowClear(P.position,e.g.position,ov)){if(d<bd){bd=d;te=e;tg=e.g.position}}else if(d<bb){bb=d;tb=e}}
  if(!te&&tb){te=tb;tg=tb.g.position;if((fb||K[' '])&&!P.userData.climb&&(LCT-=dt)<=0){LCT=4;toast('🧱 العدو ورا ساتر، طلقاتك عم تعلق فيه · غيّر مكانك')}}
  {const me=MA.on&&fb?mouseTarget(W[wi].range||24):null;if(me){te=me;tg=me.g.position}}}
 if(!tg&&gate.open&&base.hp>0&&dd(base.position,P.position)<30){const p=P.position,q={x:clamp(p.x,-4.9,4.9),z:clamp(p.z,-34.9,-25.1)};if(sight(p,q,BASE_COV))tg=base.position}
 let xt=null;if(!tg){xt=extraTarget();if(xt)tg=xt.pos}
 if(!tg&&!jetOn()){let rb=null,rd=W[wi].range||30;for(const r of RIBS)if(r.hp>0){const d=dd(r.m.position,P.position);if(d<rd){rd=d;rb=r}}if(rb){xt={pos:rb.m.position,skip:null,vy:0};tg=rb.m.position}
  else if(SHIP&&!SHIP.down&&Math.hypot(P.position.x-SHIPX,P.position.z-SHIPZ)<(W[wi].range||30)+4){const q={x:SHIPX-3,y:1,z:clamp(P.position.z,SHIPZ-15,SHIPZ+15)};xt={pos:q,skip:null,vy:0};tg=q}}
 if(!tg&&!heliOn()&&!jetOn()){const h=nearEH();if(h){const q=h.m.position;xt={pos:q,skip:null,vy:(q.y-1)/Math.max(1,dd(q,P.position))*34};tg=q}}
 /* بالسكوب: الهدف هو العدو اللي تحت الصليب (ولا شي = الطلقة بتروح مطرح ما عم تأشّر) */
 if(SCOPE){tg=null;te=null;xt=null;let bm=.5;const sx=Math.sin(SY),sz=Math.cos(SY),R=W[wi].range||40;
  for(const e of en){if(e.hp<=0)continue;const p=e.g.position,ax=p.x-P.position.x,az=p.z-P.position.z,d=Math.hypot(ax,az);if(d<1||d>R)continue;
   const lat=Math.abs(sx*az-sz*ax),fw=sx*ax+sz*az,vy=Math.abs(Math.atan2(p.y+1-P.position.y-1.62,d)-SPt)*d;if(fw<=0||vy>1.1||lat>=bm)continue;
   if(sight(P.position,p,e.wc)){bm=lat;te=e;tg=p}}}
 if(heliOn()&&tg&&!heliFwd(tg)){tg=null;te=null;xt=null} /* رشاش الهليكوبتر بمقدّمتها: ما بيطخ لورا */
 const aiming=shotT<.35;
 if(heliOn()&&!(aiming&&tg)){fx=Math.sin(HELI.h);fz=Math.cos(HELI.h)}else if(SCOPE&&!tg){fx=Math.sin(SY);fz=Math.cos(SY)}else if(aiming&&tg){const ax=tg.x-P.position.x,az=tg.z-P.position.z,l=Math.hypot(ax,az)||1;fx=ax/l;fz=az/l}else if(moving){const l=Math.hypot(hx,hz)||1;fx=hx/l;fz=hz/l}
 if(!P.userData.climb)turn(P,Math.atan2(fx,fz),aiming?40:14,dt);
 if(gliderOn())P.rotation.y=GLD.h;
 if(horseOn()){const d=Math.atan2(Math.sin(P.rotation.y-HRS.h),Math.cos(P.rotation.y-HRS.h));P.rotation.y=HRS.h+clamp(d,-.5,.5)} /* عالحصان: الجسم ما بيلف أكتر من 30 درجة لحتى تضل الإجرين عجنبين الحصان */
 /* لما يكون وجهه لازق بجدار: بيرفع السبطانة لفوق بدل ما تفوت جوّا الحيط (الإيدين بتلحق السلاح) */
 {const u=P.userData,fx0=Math.sin(P.rotation.y),fz0=Math.cos(P.rotation.y);let gap=1.2;
  for(let s=.3;s<1.2;s+=.08){const x=P.position.x+fx0*s,z=P.position.z+fz0*s;if(cov.some(o=>!o.low&&inside(o,x,z,0))){gap=s;break}}
  const want=u.climb?0:Math.min(1,Math.max(0,(1.1-gap)/.45));u.tuck=(u.tuck||0)+(want-(u.tuck||0))*Math.min(1,dt*10);tuckGun(u)}
 cd-=dt;if(firing&&cd<=0){const w=W[wi];const high=aiming&&te&&te.wc?te:null;const HG=heliOn()?heliGun():null;if(HG&&aiming&&tg){const ax=tg.x-HG.x,az=tg.z-HG.z,l=Math.hypot(ax,az)||1;fx=ax/l;fz=az/l}
 for(let k=0;k<(w.pel||1);k++){shoot(HG||P.position,fx,fz,true,w.d*dmgM()*(goldM4()?1.2:1),w.s*accM(),high?high.wc:aiming&&xt?xt.skip:null,HG?((tg?(tg.y||0)+1:0)-HG.y-1.35)/Math.max(2,tg?dd(tg,HG):8)*34:high?high.g.position.y/Math.max(1,dd(high.g.position,P.position))*34:aiming&&xt?xt.vy:0);const b=bul[bul.length-1];if(heliOn())b.air=1;b.wi=wi;if(w.range)b.t=w.range/34+.15}cd=w.r*(goldM4()?.7:1)*rofM();P.userData.ft=.05;PSHOT=AIT;SND.shot(w.snd,1,wi);KICK=Math.min(.6,KICK+(wi===4?.5:w.pel?.3:Math.min(.18,w.d*.08)))}
 SC_T=tg;
 anim(P,dt,covered);if(P.userData.step)SND.step();
 crateT-=dt;if(!TW&&!TRN&&!baseDown&&crateT<=0&&crates.length<2){let x,z,i=0;do{x=rnd(-30,30);z=rnd(-10,30)}while(!free(x,z,1.2)&&++i<60);
  const m=new THREE.Group();bx(1.05,.5,.6,M_olive,0,.34,0,m);bx(1.1,.12,.65,M_olive,0,.65,0,m);[-.35,.35].forEach(a=>bx(.08,.66,.68,M_black,a,.39,0,m));bx(.3,.05,.07,M_steel,0,.77,0,m);
  [-.15,0,.15].forEach(a=>{cyl(.035,.035,.22,M_gold,a,.34,.34,m);cyl(.001,.035,.09,M_steel,a,.49,.34,m)});m.position.set(x,0,z);scene.add(m);crates.push({m});crateT=9}
 breachUpdate(dt);enemyAI(dt);levelUpdate(dt);if(EH.length)ehTick(dt);if(RIBS.length||SHIP||BOAT)seaTick(dt);if(curTh==='moon')queenTick(dt);if(MIS.length)missileTick(dt);jetTick(dt);if(GLD)gliderTick(dt);
 /* الرصاص: خطوات صغيرة حتى لا يقفز فوق الجدران */
 for(let i=bul.length-1;i>=0;i--){const b=bul[i],p=b.m.position;b.t-=dt;let hit=b.t<=0;const n=Math.ceil(34*dt/.25)||1;
  for(let k=0;k<n&&!hit;k++){p.x+=b.vx*dt/n;p.z+=b.vz*dt/n;p.y+=b.vy*dt/n;
   if(!b.team&&!b.wz&&state==='play'&&Math.abs(p.x-P.position.x)<2&&Math.abs(p.z-P.position.z)<2&&dd(p,P.position)<1.9){b.wz=1;if(Math.random()<.55)play('whizz',.55,rnd(.88,1.15))}
   if(b.team){for(const e of en){if(e.hp>0&&(!e.wc||b.skip===e.wc)&&dd(p,e.g.position)<.8){if(e.shd&&shBlock(e,b,p)||e.tk&&tkBlock(e,b,p)){hit=true;break}e.hp-=b.d;if(b.team&&PK.inc)e.burn=2.5;e.lw=b.wi;e.ld=dd(P.position,e.g.position);hit=true;SND.flesh(near(p));SND.hitm();foeHit(e,b);e.fl=.08;foeFlash(e,true);if(e.hp>0)dmgNum(p.x,2.1,p.z,Math.round(b.d*10),b.d>=2?'c':'');spark(p.x,1.3,p.z,0x8a1c14,5,2,.35);break}}
    if(!hit&&nxBul(b,p))hit=true;
    if(!hit&&base.hp>0&&Math.abs(p.x-base.position.x)<4.6&&Math.abs(p.z-base.position.z)<4.6){const rk=b.wi===4;base.hp-=rk?base.hp:b.d*3;hit=true;if(rk)toast('🚀 ضربة قاذف وحدة دمّرت القاعدة!');SND.wall(near(p));spark(p.x,1.35,p.z,0xffcc66,6,3,.35)}
    if(!hit)for(const c of camps)if(!c.down&&Math.abs(p.x-c.x)<1.3&&Math.abs(p.z-c.z+.35)<1.1&&p.y<2.4){c.hp-=b.wi===4?c.hp:b.d*3;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
    if(!hit)for(const t of turrets)if(!t.down&&dd(p,t)<1.1&&p.y>3.6){t.hp-=b.wi===4?t.hp:b.d;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
    if(!hit)for(let mi=mines.length-1;mi>=0;mi--){const m=mines[mi];if(Math.hypot(p.x-m.x,p.z-m.z)<.5){hit=true;boomAt(m.x,.3,m.z,false);if(Math.hypot(P.position.x-m.x,P.position.z-m.z)<3){hp-=20*armM();SND.hurt()}scene.remove(m.g);mines.splice(mi,1);break}}}
   if(b.team&&!hit)for(const r of RIBS)if(r.hp>0&&p.y<3&&dd(p,r.m.position)<2.8){r.hp-=b.wi===4?60:b.d*1.5;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
   if(b.team&&!hit&&SHIP&&!SHIP.down&&p.y<7&&inShip(p.x,p.z,.3)){SHIP.hp-=b.wi===4?50:b.d*3;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35)}
   if(b.team&&!hit)for(const h of EH)if(h.hp>0&&Math.hypot(p.x-h.m.position.x,p.z-h.m.position.z)<2.6&&Math.abs(p.y-h.m.position.y-1)<2.2){h.hp-=b.wi===4?70:b.d;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,6,3,.35);break}
   if(b.team||hit){}else if(tankOn()&&p.y<3.6&&Math.hypot(p.x-TANK.m.position.x,p.z-TANK.m.position.z)<2.8){TANK.hp-=.35;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(jetOn()&&Math.hypot(p.x-JET.m.position.x,p.z-JET.m.position.z)<4&&Math.abs(p.y-JET.m.position.y)<4){JET.hp-=1.5;hit=true;spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(heliOn()&&Math.hypot(p.x-HELI.m.position.x,p.z-HELI.m.position.z)<2.4){HELI.hp-=1.2;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   else if(meleeBlock(b,p))hit=true;
   else if(INV<=0&&!heliOn()&&!jetOn()&&!tankOn()&&!(gliderOn()&&Math.abs(p.y-1.2-P.position.y)>2.5)&&!(P.userData.swim&&Math.random()<.5)&&dd(p,P.position)<(covered?.5:.7)&&Math.random()>[0,.3,.6][P.userData.st||0]+(P.userData.run||0)*.22){pHit((b.pd?b.pd*EDM():EDMG())*armM()*(CAR&&CAR.on?.5:boatOn()?.5:1));hit=true;SND.hurt();shakeT=Math.max(shakeT||0,.14);hurtDir(b.vx,b.vz);spark(p.x,1.2,p.z,0x8a1c14,5,2,.35)}
   if(!hit&&!b.team&&CAR&&!CAR.dead&&p.y<2.8&&dd(p,CAR.m.position)<(CAR.truck?2.4:1.5)){CAR.hp-=.8;hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xffcc66,4,2,.25)}
   if(!hit&&!b.team&&opBul(p))hit=true;
   if(!hit&&!(b.air&&p.y>3.2)&&blocked(b,p.x,p.z)){hit=true;SND.wall(near(p));spark(p.x,p.y,p.z,0xd8c9a0,6,2.5,.3)}}
  if(hit&&b.team&&b.wi===4)rpgBlast(p); /* قذيفة القاذف بتنفجر وين ما ضربت */
  if(hit){scene.remove(b.m);bul.splice(i,1)}}
 flashTick(dt);for(let i=en.length-1;i>=0;i--)if(en[i].hp<=0){if(en[i].courier)courDie(en[i]);foeFlash(en[i],false);nxDie(en[i]);onKill(en[i]);if(en[i].lw!=null){SND.kill();buzz(18)}if(en[i].laser)scene.remove(en[i].laser);const q=en[i].g.position,y=q.y;if(y>1)push(q,.8);if(Math.random()<.07)medBag(q.x,q.z);else if(mission>=4&&Math.random()<.05&&!VESTS.length)vest(q.x,q.z);else drop(q,Math.random()<.15?1:0);kill(en[i].g);en.splice(i,1)}
 medUpdate(dt);
 /* الغنائم */
 for(let i=coins.length-1;i>=0;i--){const c=coins[i];c.m.rotation.y+=dt*4;if(dd(c.m.position,P.position)<1.6){c.k?gold++:cash+=10;SND.pick();scene.remove(c.m);coins.splice(i,1)}}
 for(let i=crates.length-1;i>=0;i--){const c=crates[i];c.m.rotation.y+=dt*2;if(dd(c.m.position,P.position)<1.6){
  hp=Math.min(MAXHP(),hp+30);gold+=2;toast('🩹 صحة +30  🪙 +2');SND.pick();scene.remove(c.m);crates.splice(i,1)}}
 /* النهاية: تدمير القاعدة ثم القضاء على من تبقى، ثم البحث عن الجوهرة */
 if(base.hp<=0&&!baseDown){baseDown=true;openGate(true);boomT=0;SND.boom();toast('💥 تم تدمير القاعدة!')}
 if(baseDown){if(boomT<1.8){boomT+=dt;base.scale.y=Math.max(.03,1-boomT*.8);if(Math.random()<dt*14)puff(rnd(-5,5),rnd(1,4),-30+rnd(-5,5),rnd(1.1,1.9));
   if(boomT>=1.8){scene.remove(base);const i=cov.indexOf(BASE_COV);if(i>=0)cov.splice(i,1)}}
  txt('on',en.length?'⚔️ اقضِ على الأعداء المتبقين: '+en.length+(leftCamps()?' · 🏕️ مخازن: '+leftCamps():''):leftCamps()?'🏕️ دمّر مخازن الذخيرة الباقية: '+leftCamps():'✅ المنطقة آمنة')}
 else{txt('on',(gate.open?(en.length?'🎯 '+NAMES[(mission-1)%3]:'🎯 ادخل من الباب وأطلق النار على القاعدة لتدمرها'):'🏰 اخترق السور: فجّر الباب أو ألهِ الحراس')+(leftCamps()?' · 🏕️ '+leftCamps():''));sty('bf','width',Math.max(0,base.hp/base.max*100)+'%')}
 if(baseDown)sty('bf','width','0%');
 if(hp<=0){hp=0;covered=false;lose()}else if(baseDown&&boomT>=1.8&&!en.length&&!leftCamps()&&PH.st!=='ext'&&opsReady()){if(PH.m!==mission)phPlan();if(PH.mid&&!PH.st){phMid();follow();return}if(!PH.mid||PH.st==='done'){startHunt();follow();return}}
 if(TW)towerUpdate(dt);if(TRN)trainUpdate(dt);
 if(hole&&UNL)txt('on','🔓 المرحلة '+(mission+1)+' مفتوحة: ادخل الحفرة 🕳️ وقت ما بدك');else if(EV&&UNL)txt('on',tl('🔓 المرحلة '+(mission+1)+' مفتوحة: روح عالدخان الأخضر 🟢','🔓 Level '+(mission+1)+' unlocked: head to the green smoke 🟢'));if(intoHole())return;
 houseTick(dt);opsTick(dt);nxTick(dt);fireTick(dt);bossTick(dt);meleeTick(dt);grenTick(dt);rstTick();phTick(dt);hud();breachUI();climbUI();carUI();altUI();horseUI();gliderUI();heliUI();jetUI();tankUI();boatUI();follow();
}
let last=performance.now();
function loop(now){requestAnimationFrame(loop);if(ADP){last=now;return} /* وقت الإعلان اللعبة واقفة */quality(now-last);const dt=Math.max(0,Math.min((now-last)/1000,.05));last=now;ENV_T.v.value=now/1000;try{gpTick(dt)}catch(e){}update(dt);cineTick(dt);hqTick(dt);if(!COARSE&&Q.pr>=Q.max||(++FR&1))R.shadowMap.needsUpdate=true;const pv=P.visible,hb=[];if(SCOPE){P.visible=false;for(const b of bul)if(b.team&&b.m.visible){b.m.visible=false;hb.push(b.m)}}
 fxTick(dt);tutTick(dt);const cf=camFx(dt);if(CINE&&CINE.sp)R.render(CINE.sp.sc,CINE.sp.c);else if(TWS){twTick(dt);if(TWS)R.render(TWS.sc,TWS.c);else R.render(scene,cam)}else R.render(scene,cam);if(cf)camFxEnd();P.visible=pv;for(const m of hb)m.visible=true} /* بالسكوب: جسمك ورصاصك ما بيبيّنوا لحتى ما يغطّوا الشوفة */
hud();follow();
/* ===== الدخول السينمائي: الفضاء ← الغوص بين الغيم ← المقاتل تحت القمر ← العنوان. وأول إنزال: الملف السرّي =====
   بالمرة الأولى الدخول كامل (~8 ثواني)، بعدها قصير (الغوص بس). دايماً في «تخطّي». */
let CINE=null,MMOON=null,BRF=null;
/* قمر الشاشة الرئيسية: بيكبر مع كل مرحلة بتخلّصها (المرحلة 1 صغير وبعيد، 99 بيعبّي السما) */
function menuMoon(on){if(!on){if(MMOON){scene.remove(MMOON);MMOON=null}return}if(!SPT)spaceLoad();
 if(!MMOON){MMOON=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,fog:false,depthWrite:false,transparent:true}));MMOON.renderOrder=-1;scene.add(MMOON)}
 const k=Math.max(0,Math.min(1,(TOP-1)/98)),s=46+k*120;MMOON.scale.set(s,s,1);MMOON.userData.up=48+s*.22}
function moonTick(){if(state==='menu'&&WX!=='night'&&$('intro').style.display==='block')menuNight();if(!MMOON)return;if(state!=='menu'){menuMoon(false);return}const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;if(f.lengthSq()<1e-4)f.set(0,0,-1);f.normalize();
 MMOON.position.set(cam.position.x+f.x*230,cam.position.y+MMOON.userData.up,cam.position.z+f.z*230)}
/* الشاشة الرئيسية بالليل لحتى يبيّن القمر */
function menuNight(){if(state!=='menu')return;WX='night';skyCol(false);menuMoon(true)}
function cineSpace(){if(!SPT)spaceLoad();const sc=new THREE.Scene();sc.background=new THREE.Color(0x02030a);
 const N=2600,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*420;pos[i*3+1]=(Math.random()-.5)*260;pos[i*3+2]=-110-Math.random()*80}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false})));
 const l=new THREE.DirectionalLight(0xffffff,1.3);l.position.set(-1,.6,.6);sc.add(l,new THREE.AmbientLight(0x223344,.4));
 const e=new THREE.Mesh(new THREE.SphereGeometry(60,64,48),new THREE.MeshLambertMaterial({map:SPT.earth,color:0xffffff}));e.position.set(0,-80,-40);e.rotation.set(.3,2.2,0);sc.add(e);
 const cl=new THREE.Mesh(new THREE.SphereGeometry(60.6,64,48),new THREE.MeshLambertMaterial({color:0xffffff,alphaMap:SPT.clouds,transparent:true,depthWrite:false}));e.add(cl);
 const at=new THREE.Mesh(new THREE.SphereGeometry(62,64,48),new THREE.MeshBasicMaterial({color:0x4aa8ff,transparent:true,opacity:.22,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));at.position.copy(e.position);sc.add(at);
 const m=new THREE.Sprite(new THREE.SpriteMaterial({map:SPT.moon,transparent:true}));m.scale.set(26,26,1);m.position.set(38,22,-60);sc.add(m);
 const c=new THREE.PerspectiveCamera(40,cam.aspect,.1,1000);c.position.set(0,0,44);return{sc,c,e,cl}}
function cineCap(h){const el=$('cine');if(el)el.querySelector('.cc').innerHTML=h}
function cineStart(){const full=!localStorage.getItem('mk_cine');try{localStorage.setItem('mk_cine','1')}catch(e){}
 const el=$('cine');el.style.display='block';el.className=full?'full':'short';document.body.classList.add('cining');$('intro').classList.add('hold');
 CINE={t:full?0:3.6,full,sp:full?cineSpace():null,q0:null};
 if(full){cineCap('<div class="l1">'+tl('قوّات الظل احتلّت الأرض','The Shadow Forces took the Earth')+'</div><div class="l2">'+tl('... والمهرب الوحيد فوق','... the only way out is up')+'</div>')}else cineCap('')}
function cineEnd(){if(!CINE)return;CINE=null;$('cine').style.display='none';document.body.classList.remove('cining');EVF.to=0;
 const it=$('intro');it.classList.remove('hold');it.classList.add('reveal');setTimeout(()=>it.classList.remove('reveal'),2600)}
/* كل فريم بعد update: منحرّك الكاميرا حسب المرحلة */
function cineTick(dt){moonTick();if(BRF)return brfTick(dt);const C=CINE;if(!C)return;C.t+=dt;evFog(dt);const t=C.t;
 if(t<3.6&&C.sp){const k=t/3.6;C.sp.c.aspect=cam.aspect;C.sp.c.updateProjectionMatrix();C.sp.c.position.set(0,-k*6,44-k*14);C.sp.c.lookAt(6*k,-8*k,-60);C.sp.e.rotation.y+=dt*.04;C.sp.cl.rotation.y+=dt*.06;
  if(t>2.9){EVF.c='255,255,255';EVF.to=1}return}
 if(C.sp){C.sp=null;cineCap('')} /* بين الغيم: منرجع لمشهد اللعبة */
 if(t<3.9){EVF.c='255,255,255';EVF.to=1}else EVF.to=0;
 /* الغوص: من فوق القاعدة لورا المقاتل (كاميرا الشاشة الرئيسية نفسها) */
 const qT=cam.quaternion.clone(),pT=cam.position.clone();
 if(!C.q0){C.p0=new THREE.Vector3(pT.x*.3,95,pT.z*.3-20);const o=new THREE.Object3D();o.position.copy(C.p0);o.lookAt(0,0,-10);C.q0=o.quaternion.clone()}
 const k=Math.min(1,(t-3.6)/3.4),e=1-Math.pow(1-k,3);cam.position.lerpVectors(C.p0,pT,e);cam.quaternion.copy(C.q0).slerp(qT,Math.min(1,e*1.05));
 if(Math.random()<.5&&k<.6&&state==='menu'){}
 if(k>=1)cineEnd()}
function cineSkip(){if(BRF)return brfEnd();if(CINE){CINE.sp=null;cineEnd()}}
/* ===== الملف السرّي: بس أول إنزال. الكاميرا من فوق القاعدة، وصوت القيادة باللاسلكي ===== */
function brfNeed(){let s=0;try{s=localStorage.getItem('mk_brief')}catch(e){}return !s&&TOP<=1&&CUR<=1}
function brfStart(go){try{localStorage.setItem('mk_brief','1')}catch(e){}const el=$('brief');el.style.display='block';document.body.classList.add('cining');
 BRF={t:0,go,n:0};const L=LANG==='en'?['▸ TARGET: 100 enemy bases','▸ LAST STOP: the Moon 🌕','▸ SURVIVAL ODDS: <em>3%</em>']:['▸ الهدف: 100 قاعدة للعدو','▸ آخر محطة: سطح القمر 🌕','▸ فرص النجاة: <em>٣٪</em>'];BRF.L=L;
 el.querySelector('.bt').innerHTML='<div class="bh">📻 '+tl('القيادة ← المقاتل · تردّد مشفّر 4.7','HQ → FIELD · encrypted 4.7')+'</div><div class="bn">'+tl('العملية: هروب للقمر','OPERATION: MOON ESCAPE')+'</div><div class="bl"></div>';
 el.querySelector('.st').classList.remove('on');
 Promise.all(['r_on','x_op','r_off'].map(hqLoad)).then(bs=>{if(!BRF)return;const play=(i,at)=>{const b=bs[i];if(!b||!AC)return 0;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=i===1?1.05:.5;s.connect(g);g.connect(master);s.start(AC.currentTime+at);BRF.src=BRF.src||[];BRF.src.push(s);return b.duration};
  const a=play(0,0)||.2,v=play(1,a+.05)||8;play(2,a+v+.15);BRF.dur=Math.max(BRF.dur||0,a+v+.6)}).catch(()=>{})}
function brfTick(dt){const B=BRF;B.t+=dt;const c=cam;c.position.set(0,92-Math.min(1,B.t/9)*18,10);c.lookAt(0,0,-8);
 const nx=Math.min(B.L.length,Math.floor((B.t-1.2)/1.6)+1);if(nx>B.n&&B.t>1.2){B.n=nx;$('brief').querySelector('.bl').innerHTML=B.L.slice(0,nx).join('<br>')+'<span class="cur">▌</span>'}
 if(B.t>6.4&&!B.stp){B.stp=1;$('brief').querySelector('.st').classList.add('on');try{SND.pick&&SND.pick()}catch(e){}}
 if(B.t>Math.max(9.6,(B.dur||0)+.2))brfEnd()}
function brfEnd(){const B=BRF;if(!B)return;BRF=null;if(B.src)for(const s of B.src)try{s.stop()}catch(e){}$('brief').style.display='none';document.body.classList.remove('cining');B.go()}
/* الآيفون أحياناً بيزيح الصفحة (بعد ما يركّز عزر أو يدوّر الشاشة) فبتصير الأزرار مرسومة بمكان واللمس بمكان تاني: منرجّعها لمكانها دايماً */
function pinPage(){const se=document.scrollingElement||document.documentElement;if(window.scrollX||window.scrollY||se.scrollTop||document.body.scrollTop)window.scrollTo(0,0),se.scrollTop=0,document.body.scrollTop=0}
['scroll','resize','orientationchange','focusin'].forEach(k=>window.addEventListener(k,()=>{pinPage();setTimeout(pinPage,300)},{passive:true}));
if(window.visualViewport){visualViewport.addEventListener('resize',pinPage);visualViewport.addEventListener('scroll',pinPage)}
document.addEventListener('pointerup',e=>{const b=e.target.closest&&e.target.closest('button');if(b)setTimeout(()=>b.blur(),0)},true);setInterval(pinPage,1000);
/* ===== يد التحكم (Xbox / PlayStation / أي يد بالترتيب القياسي) =====
   العصا اليسار حركة · اليمين كاميرا · RT إطلاق · LT سكوب · A قفز/تسلّق/إنزال/مظلة · B جلوس · ↓ انبطاح · X اركب/انزل/فجّر/الزر يلي بيطلع
   Y بدّل السلاح · LB قنبلة · RB ضربة يد · ←→ أدوات الجوهرة · Start الإعدادات · Back المفاتيح. وبالقوائم: الأسهم/العصا للتنقل، A اختيار، B رجوع */
/* أسماء الأزرار: إذا القبضة بلايستيشن منكتب ✕ ◯ □ △ بدل أسماء الإكس بوكس */
const GPN={A:'✕',B:'◯',X:'□',Y:'△',LB:'L1',RB:'R1',LT:'L2',RT:'R2',Start:'Options',Back:'Share'},gpN=k=>GPD.ps&&GPN[k]||k;
const GPD={on:false,prev:[],f:false,mv:false,foc:null,sx:0,sy:0};
const gpVis=el=>{if(!el||el.disabled)return false;const r=el.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(el).visibility!=='hidden'&&el.offsetParent!==null};
function gpLayer(){const d=id=>$(id)&&getComputedStyle($(id)).display!=='none';
 if($('keys').style.display==='flex')return{c:$('keys'),back:()=>$('keys').style.display='none'};
 if(CINE||BRF)return{skip:1};
 if($('lmap').classList.contains('open'))return{c:$('lmap'),back:()=>$('lmx').click()};
 if($('perk').style.display==='flex')return{c:$('perk')};
 if($('ov').style.display==='flex')return{c:$('ov')};
 if($('gearP').classList.contains('open'))return{c:$('gearP'),back:()=>$('gearP').classList.remove('open')};
 if(state==='menu'&&$('intro').style.display==='block'){const it=$('intro');return it.classList.contains('dayon')?{c:$('iday'),back:()=>it.classList.remove('dayon')}:{c:it,pref:$('iplay')}}
 return null}
function gpFocus(el){if(GPD.foc)GPD.foc.classList.remove('gpf');GPD.foc=el;if(el){el.classList.add('gpf');try{el.scrollIntoView({block:'nearest'})}catch(e){}}}
function gpNav(L,dx,dy){const bs=[...L.c.querySelectorAll('button,.lt:not(.lock)')].filter(gpVis);if(!bs.length)return;
 if(!GPD.foc||!bs.includes(GPD.foc)){gpFocus(L.pref&&bs.includes(L.pref)?L.pref:bs[0]);if(!dx&&!dy)return}
 if(!dx&&!dy)return;const a=GPD.foc.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs_=1e9;
 for(const b of bs){if(b===GPD.foc)continue;const r=b.getBoundingClientRect(),vx=r.left+r.width/2-ax,vy=r.top+r.height/2-ay,along=vx*dx+vy*dy;if(along<=4)continue;const sc=along+Math.abs(vx*dy-vy*dx)*2.2;if(sc<bs_){bs_=sc;best=b}}
 if(best){gpFocus(best);try{SND.beep&&SND.beep(900)}catch(e){}}}
function gpTick(dt){const pads=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const p of pads)if(p&&p.connected&&p.buttons&&p.buttons.length>9){g=p;break}
 if(!g){if(GPD.on){GPD.on=false;if(GPD.f)fb=false;GPD.f=false;if(GPD.mv&&jid===null){jx=jy=0}GPD.mv=false;gpFocus(null)}return}
 const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5)),E=i=>B(i)&&!GPD.prev[i],A=i=>{const v=g.axes[i]||0;return Math.abs(v)<.2?0:v};
 if(!GPD.on){GPD.on=true;GPD.ps=/054c|playstation|dualsense|dualshock|wireless controller/i.test(g.id||'');setDesk(true);toast('🎮 '+tl('يد التحكم جاهزة · '+gpN('Back')+' لتشوف الأزرار','Controller ready · press '+gpN('Back')+' to see the buttons'),3500)}
 const lx=A(0),ly=A(1),rx=A(2),ry=A(3);
 /* العصا كأسهم بالقوائم: ضربة وحدة لكل ميلة */
 const sx=lx>.6?1:lx<-.6?-1:0,sy=ly>.6?1:ly<-.6?-1:0,nx=(E(15)?1:E(14)?-1:0)||(sx!==GPD.sx?sx:0),ny=(E(13)?1:E(12)?-1:0)||(sy!==GPD.sy?sy:0);GPD.sx=sx;GPD.sy=sy;
 const L=gpLayer();
 if(L){if(GPD.f){GPD.f=false;fb=false}if(GPD.mv&&jid===null){jx=jy=0;GPD.mv=false}
  if(L.skip){if(E(0)||E(1)||E(9))cineSkip()}
  else{gpNav(L,nx,ny);if(E(0)&&GPD.foc)GPD.foc.click();if(E(1)&&L.back)L.back();if(E(8)&&L.c===$('keys'))L.back()}}
 else{gpFocus(null);
  if(jid===null){if(lx||ly){jx=lx;jy=ly;GPD.mv=true}else if(GPD.mv){jx=jy=0;GPD.mv=false}}
  if(rx||ry){if(SCOPE){const k=1.5*dt/(SZW[wi]||1);SY-=rx*k;SPt=clamp(SPt-ry*k*.8,-.6,.6)}else{CAMDT=performance.now();camYaw-=rx*dt*2.6;camPitch=clamp(camPitch+ry*dt*1.5,.1,1.35)}}
  const f=B(7);if(f!==GPD.f){GPD.f=f;fb=f}
  if(E(0)){if(gpVis($('jump')))jump();else hop()}
  if(E(1))setSt(1);if(E(13))setSt(2);
  if(E(2)){for(const id of ['carB','horseB','trnB','gldB','heliB','jetB','tankB','boatB','chopB','fireB','mapB','gbomb','lure']){const b=$(id);if(gpVis(b)){if(b.onclick)b.click();else b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));break}}}
  if(E(3))swapW();if(E(4))grenThrow();if(E(5))meleePress();if(!B(5)&&GPD.prev[5])meleeRelease();
  if(E(6)&&W[wi]&&W[wi].zoom)setScope(!SCOPE);
  if(E(14)||E(15)){const ts=[...$('tools').children].filter(gpVis);if(ts.length){const i=ts.findIndex(b=>b.classList.contains('on'));const n=ts[(i+(E(15)?1:-1)+ts.length)%ts.length];setTool(n.dataset.t)}}
  if(E(9))$('gear').click()}
 if(E(8)&&!(L&&L.c===$('keys')))keysShow();
 GPD.prev=g.buttons.map((b,i)=>B(i))}
addEventListener('gamepadconnected',()=>{try{gpTick(0)}catch(e){}});
/* كمبيوتر بلا شاشة لمس: منخفي أزرار اللمس، ومنفرجي المفاتيح */
let DESK=false;function setDesk(on){if(DESK===on)return;DESK=on;document.body.classList.toggle('desk',on);const b=$('ikeys');if(b)b.style.display=on?'':'none'}
try{setDesk(!matchMedia('(pointer:coarse)').matches&&!(navigator.maxTouchPoints>0))}catch(e){}
addEventListener('touchstart',()=>setDesk(false),{passive:true,capture:true});
function keysShow(ms){const k=$('keys');const r=(a,b)=>'<div><kbd'+({'✕':' class="ps" style="color:#7fb2ff"','◯':' class="ps" style="color:#ff6b6b"','□':' class="ps" style="color:#ff8ad8"','△':' class="ps" style="color:#5fe0b0"'}[a]||'')+'>'+a+'</kbd><span>'+b+'</span></div>';
 k.innerHTML='<h3>⌨️ '+tl('التحكم بالكيبورد والماوس','Keyboard & mouse')+'</h3><div class="kg">'+
 r('WASD / ↑↓←→',tl('الحركة والسواقة','Move & drive'))+r('🖱️ '+tl('كبسة يسار','Left click'),tl('إطلاق عالعدو يلي تحت الماوس','Shoot the enemy under the cursor'))+
 r('Space',tl('إطلاق عأقرب عدو','Shoot the nearest enemy'))+r('🖱️ '+tl('يمين واسحب','Right-drag'),tl('دوّر الكاميرا','Turn the camera'))+r('🖱️ '+tl('العجلة','Wheel'),tl('تقريب وتبعيد','Zoom'))+
 r('J',tl('قفز','Jump'))+r('C',tl('جلوس','Crouch'))+r('Z',tl('انبطاح','Prone'))+r('G',tl('قنبلة','Grenade'))+r('F',tl('ضربة يد','Melee'))+r('Q',tl('بدّل السلاح','Swap weapon'))+r('E',tl('سكوب القنّاصة','Sniper scope'))+
 r('?',tl('هالشاشة','This screen'))+'</div><h3>🎮 '+(GPD.ps?tl('قبضة البلايستيشن','PlayStation controller'):tl('يد التحكم','Controller'))+'</h3><div class="kg">'+
 r(tl('العصا اليسار','Left stick'),tl('الحركة والسواقة','Move & drive'))+r(tl('العصا اليمين','Right stick'),tl('الكاميرا والسكوب','Camera & scope'))+r(gpN('RT'),tl('إطلاق','Shoot'))+r(gpN('LT'),tl('سكوب القنّاصة','Sniper scope'))+
 r(gpN('A'),tl('قفز · تسلّق · إنزال · مظلة','Jump · climb · drop · parachute'))+r(gpN('B'),tl('جلوس','Crouch'))+r('D-pad ↓',tl('انبطاح','Prone'))+r(gpN('X'),tl('اركب · انزل · فجّر الباب','Board · exit · breach'))+r(gpN('Y'),tl('بدّل السلاح','Swap weapon'))+r(gpN('LB'),tl('قنبلة','Grenade'))+r(gpN('RB'),tl('ضربة يد','Melee'))+r('D-pad ← →',tl('أدوات الجوهرة','Gem tools'))+r(gpN('Start'),tl('الإعدادات','Settings'))+r(gpN('Back'),tl('هالشاشة','This screen'))+'</div><small>'+tl('كبسة بأي مكان لتسكّر','Click anywhere to close')+'</small>';
 k.style.display='flex';clearTimeout(k._t);if(ms)k._t=setTimeout(()=>k.style.display='none',ms)}
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='?'||e.key==='F1'){e.preventDefault();const k=$('keys');if(k.style.display==='flex')k.style.display='none';else keysShow()}else if(e.key==='Escape')$('keys').style.display='none'});
/* شاشة البداية */
function intro(){window.GAME_UP=1;document.body.classList.add('inmenu');const cont=HAS&&(CUR>1||KILLS>0);$('iplay').textContent=cont?'▶️ كمّل من المرحلة '+CUR:'✈️ ابدأ الإنزال';if(NGP>0)$('iplay').textContent+=' · 💎+'+NGP;
 $('inew').style.display=cont?'':'none';$('ishop').style.display=HAS?'':'none';$('imap').style.display=$('irec').style.display=HAS?'':'none';if($('itw'))$('itw').style.display=HAS?'':'none';hide();$('intro').style.display='block';dayLoad();dayUI();menuV2();menuNight();if(!window.CINE0){window.CINE0=1;try{cineStart()}catch(e){console.warn('cine',e);cineEnd()}}}
/* الشاشة الرئيسية الجديدة: العنوان فوق، زر كبير تحت، والباقي أيقونات صغيرة؛ مهمات اليوم والهدية بنافذة صغيرة */
function menuV2(){const it=$('intro');if(!it.classList.contains('v2')){it.classList.add('v2');const bar=document.querySelector('#intro .ibtns>div:last-child');bar.id='ibar';
 const g=document.createElement('button');g.id='igift';bar.insertBefore(g,bar.firstChild);g.onclick=e=>{e.stopPropagation();SND.pick&&SND.pick();it.classList.toggle('dayon')};
 it.addEventListener('click',e=>{if(it.classList.contains('dayon')&&!e.target.closest('#iday,#igift'))it.classList.remove('dayon');setTimeout(giftBadge,60)});
 const tw=document.createElement('button');tw.id='itw';tw.innerHTML='<i>🗼</i><span>'+tl('البرج','Tower')+'</span>';tw.style.display=HAS?'':'none';tw.onclick=e=>{e.stopPropagation();initAudio();SND.pick&&SND.pick();it.style.display='none';twShow(()=>intro(),null)};bar.insertBefore(tw,$('irec'));
 const kb=document.createElement('button');kb.id='ikeys';kb.innerHTML='<i>⌨️</i><span>'+tl('المفاتيح','Keys')+'</span>';kb.style.display=DESK?'':'none';kb.onclick=e=>{e.stopPropagation();keysShow()};bar.appendChild(kb);
 const sb=document.createElement('div');sb.id='isub';$('iplay').after(sb);const sk=document.createElement('div');sk.className='bars';}
 giftBadge();const st=STARS[CUR]||0;$('isub').innerHTML=HAS?'<bdi>'+tl('المرحلة ','Level ')+CUR+' / 100</bdi> <span class="ss">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</span>':''}
function giftBadge(){const b=$('igift');if(!b)return;const d=$('iday'),gi=d&&d.querySelector('.gift');b.innerHTML='<i>🎁</i><span>'+tl('اليوم','Daily')+'</span>'+(gi?'<b>1</b>':'')}
/* موسيقى المقدمة: المتصفح ما بيسمح بالصوت قبل أول لمسة، فبتبلّش مع أول كبسة عالشاشة، وبتطفى بالتدريج لما تبلّش اللعب */
const IMUS=new Audio('sfx/intro.mp3?v=3');IMUS.loop=true;IMUS.preload='none';IMUS.volume=1;IMUS.setAttribute('playsinline','');
/* الآيفون (iOS 17+): خلّي صوت اللعبة يشتغل حتى لو زر الصامت مفعّل */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}let imFade=null;
function introMusic(on){clearInterval(imFade);if(on){if(muted)return;IMUS.volume=1;imPend=true;IMUS.play().then(()=>{imPend=false;$('isnd').style.display='none'}).catch(()=>{imPend=false});return}
 if(IMUS.paused)return;const v0=IMUS.volume;IMUS.volume=Math.max(0,v0-.06);if(IMUS.volume===v0){IMUS.pause();return} /* الآيفون ما بيغيّر الصوت بالكود: منوقفها فوراً */
 imFade=setInterval(()=>{IMUS.volume=Math.max(0,IMUS.volume-.06);if(IMUS.volume<=0){clearInterval(imFade);IMUS.pause()}},80)}
/* الآيفون ما بيسمح بالصوت إلا بعد ما ترفع إصبعك (click/touchend)، مش مع أول لمسة */
/* ما منستعمل pointerdown: الآيفون بيرفضها، وطول ما الرفض ما وصل المشغّل بيبيّن «شغّال» فكانت الكبسة المسموحة تنتجاهل */
let imPend=false;const imTap=()=>{if(!imPend&&IMUS.paused&&state==='menu')introMusic(true)};
/* أي لمسة أو كبسة بأي مكان بالصفحة (حتى وقت التحميل) بتشغّل الموسيقى إذا المتصفح منعها */
for(const ev of ['touchend','click','keydown'])addEventListener(ev,imTap,{capture:true,passive:true});
/* ومنجرّب نشغّلها فوراً مع فتح اللعبة: الكمبيوتر والتطبيق المنزّل غالباً بيسمحوا، الآيفون بيرفض وبتشتغل مع أول لمسة */
try{IMUS.preload='auto';IMUS.load();introMusic(true)}catch(e){console.warn('music',e)}
$('iplay').onclick=()=>{initAudio();introMusic(false);$('intro').style.display='none';$('intro').classList.remove('dayon');lvGate(mission,()=>{if(brfNeed())brfStart(()=>startMission());else startMission()},true)};
$('inew').onclick=()=>{try{localStorage.removeItem('mk_save')}catch(e){}location.reload()};
/* آيفون (Safari) ما بيحترم touch-action:none، فالقرصة بالإصبعين أو الدبل تاب بيكبّروا الصفحة كلها وبتطلع الأزرار والسكوب برّا الشاشة. منمنعهن هون */
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||e.scale&&e.scale!==1)e.preventDefault()},{passive:false});
{let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lt<320&&!e.target.closest('.card,button,a,input'))e.preventDefault();lt=n},{passive:false})}
$('shopT').onclick=()=>{SHO=!SHO;renderShop()};
$('ilang').textContent=LANG==='en'?'🌐 عربي':'🌐 English';
$('ilang').onclick=()=>{try{localStorage.setItem('mk_lang',LANG==='en'?'ar':'en')}catch(e){}location.reload()};
$('ishop').onclick=()=>{initAudio();$('intro').style.display='none';show('🛒 '+tl('المتجر','Shop'),'','⬅️ رجوع',()=>{hide();intro()});$('hero').style.display='none';offerShop(true)};
intro();
mission=CUR;loadSoldier();
/* ترتيب التحميل: الجندي والحركات أول (بيلزموا لشاشة البداية)، وبعدين الأسلحة وطيارة الإنزال والموسيقى */
{const later=()=>{if(!SRC)return setTimeout(later,250);CG.call('game','loadingStop');coreReady();loadGuns();loadC17();if(IMUS.preload!=='auto'){IMUS.preload='auto';IMUS.load()}};later()}
requestAnimationFrame(loop);
/* ===== برج الانطلاق: كل مرحلة بتربحها (1–99) = طابق بالبرج. المقاتل بيركّب ألواح الطابق بإيده، ولونها حسب النجوم (حجر ★، فضة ★★، دهب ★★★).
   البرج مدوّر ومتدرّج (3 أقسام بتضيق لفوق)، بشبابيك، أعمدة، شرفات كل 11 طابق، وفوقه منصة انطلاق المركبة الفضائية.
   القمر بعيد كتير بالسما. لما تخلّص المرحلة 99: المقاتل بيطلع بمصعد المنصة، بيركب المركبة، وبتنطلق برحلة طويلة للقمر (المرحلة 100).
   بيطلع بعد شاشة الفوز إذا انضاف طابق أو صار أحسن، ومن زر 🗼 بالشاشة الرئيسية ===== */
var TWS=null;
let TWV={};try{TWV=JSON.parse(localStorage.getItem('mk_tw')||'{}')||{}}catch(e){TWV={}}
const TW_N=99,TW_H=.5,TW_B=.9,TW_K=12,TW_COL=[0x000000,0x9a958a,0xd5dde6,0xffc23a,0x8ff3ff];
const twC=m=>(STARS[m]||0)>0&&NGD[m]?4:(STARS[m]||0); /* لون الطابق: نجوم المرحلة، أو ألماس إذا ربحتها بلعبة جديدة+ */
const twR=L=>[4.3,3.6,2.95][Math.min(2,Math.floor(L/33))]-(L%33)/33*.35; /* نص قطر الطابق: بيضيق شوي، وكل 33 طابق درجة */
const twY=L=>TW_B+L*TW_H;
function twLayers(){let n=0;for(let m=1;m<=TW_N;m++)if((STARS[m]||0)>0)n++;return n}
function twBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1430);
 const c=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,3000);
 sc.add(new THREE.HemisphereLight(0xcfe0ff,0x2a2f3a,.85));const d=new THREE.DirectionalLight(0xfff2d8,.95);d.position.set(30,60,20);sc.add(d);
 {const N=1400,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*1.1-.1,a=Math.random()*6.283,r=Math.sqrt(1-u*u)*1500;pos.set([Math.sin(a)*r,u*1500,Math.cos(a)*r],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false})))}
 /* الأرض، الساحة، والقاعدة الدرجات */
 const gr=new THREE.Mesh(new THREE.CircleGeometry(60,48),new THREE.MeshLambertMaterial({color:0x3f5a2c}));gr.rotation.x=-Math.PI/2;sc.add(gr);
 const pz=new THREE.Mesh(new THREE.CircleGeometry(10,48),new THREE.MeshLambertMaterial({color:0x8f8a80}));pz.rotation.x=-Math.PI/2;pz.position.y=.01;sc.add(pz);
 const stm=new THREE.MeshLambertMaterial({color:0xb7b0a2});[[6.6,.15],[5.9,.45],[5.2,.75]].forEach(([r,y])=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r+.15,.3,36),stm);o.position.y=y;sc.add(o)});
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,x=Math.sin(a)*8.5,z=Math.cos(a)*8.5,l=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,2.4,6),new THREE.MeshLambertMaterial({color:0x2c3138}));l.position.set(x,1.2,z);sc.add(l);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xffe6a8}));b.position.set(x,2.5,z);sc.add(b)}
 /* الطوابق: ألواح (لونها حسب النجوم) + شبابيك + أعمدة + أرضية لكل طابق */
 const B=new THREE.BoxGeometry(1,1,1),n=TW_N*TW_K;
 const solid=new THREE.InstancedMesh(B,new THREE.MeshLambertMaterial({color:0xffffff}),n),win=new THREE.InstancedMesh(B,new THREE.MeshBasicMaterial({color:0x7fd0ff}),n),
  pil=new THREE.InstancedMesh(B,new THREE.MeshLambertMaterial({color:0x3b4250}),TW_N*4),slab=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,36),new THREE.MeshLambertMaterial({color:0x5a606b}),TW_N+1);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sv=new THREE.Vector3(),col=new THREE.Color(),Y=new THREE.Vector3(0,1,0);let si=0,wi=0,pi=0,li=0;const slot={};let hi=-1;
 for(let L=0;L<TW_N;L++){const st=twC(L+1);if(st<=0)continue;hi=Math.max(hi,L);const R=twR(L),y=twY(L)+TW_H/2,w=2*Math.PI*R/TW_K;
  for(let k=0;k<TW_K;k++){const a=k*Math.PI*2/TW_K;q.setFromAxisAngle(Y,a);
   m4.compose(v.set(Math.sin(a)*R,y,Math.cos(a)*R),q,sv.set(w*1.02,TW_H*.94,.34));solid.setMatrixAt(si,m4);col.setHex(TW_COL[st]).multiplyScalar(.92+((L*7+k*3)%5)*.025);solid.setColorAt(si,col);
   m4.compose(v.set(Math.sin(a)*(R+.18),y+.02,Math.cos(a)*(R+.18)),q,sv.set(w*.58,TW_H*.42,.04));win.setMatrixAt(wi,m4);
   slot[L*TW_K+k]=[si++,wi++]}
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;q.setFromAxisAngle(Y,a);m4.compose(v.set(Math.sin(a)*(R+.16),y,Math.cos(a)*(R+.16)),q,sv.set(.42,TW_H,.42));pil.setMatrixAt(pi++,m4)}
  m4.compose(v.set(0,twY(L)+.03,0),q.identity(),sv.set(R+.08,.06,R+.08));slab.setMatrixAt(li++,m4)}
 if(hi>=0){const R=twR(hi);m4.compose(v.set(0,twY(hi+1)+.04,0),q.identity(),sv.set(R+.12,.08,R+.12));slab.setMatrixAt(li++,m4)}
 solid.count=si;win.count=wi;pil.count=pi;slab.count=li;for(const o of [solid,win,pil,slab]){o.instanceMatrix.needsUpdate=true;sc.add(o)}if(solid.instanceColor)solid.instanceColor.needsUpdate=true;
 /* شرفات بيضا كل 11 طابق، وحافة دهبية عند كل درجة */
 const wh=new THREE.MeshLambertMaterial({color:0xe9edf2}),gd=new THREE.MeshLambertMaterial({color:0xd8a531});
 for(let L=10;L<=hi;L+=11){const t=new THREE.Mesh(new THREE.TorusGeometry(twR(L)+.5,.09,6,48),wh);t.rotation.x=Math.PI/2;t.position.y=twY(L+1);sc.add(t);
  const f=new THREE.Mesh(new THREE.CylinderGeometry(twR(L)+.55,twR(L)+.2,.12,36),wh);f.position.y=twY(L+1)-.02;sc.add(f)}
 for(const L of [33,66])if(hi>=L-1){const o=new THREE.Mesh(new THREE.CylinderGeometry(twR(L-1)+.3,twR(L-1)+.3,.18,36),gd);o.position.y=twY(L);sc.add(o)}
 /* الباقي لحد المنصة: هيكل شفاف خفيف (حلقات كل 11 طابق) */
 const gm=new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide}),lm=new THREE.LineBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.35});
 for(let L=hi+1;L<TW_N;){const e=Math.min(TW_N,(Math.floor(L/33)+1)*33),h=(e-L)*TW_H,o=new THREE.Mesh(new THREE.CylinderGeometry(twR(e-1),twR(L),h,TW_K,1,true),gm);o.position.y=twY(L)+h/2;sc.add(o);L=e}
 for(let L=hi+1;L<=TW_N;L++)if(L%11===0||L===TW_N){const r=twR(Math.min(L,TW_N-1)),pts=[];for(let k=0;k<=TW_K;k++){const a=k*Math.PI*2/TW_K;pts.push(new THREE.Vector3(Math.sin(a)*r,twY(L),Math.cos(a)*r))}sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm))}
 /* منصة الانطلاق فوق آخر طابق: مخطط شفاف لحد ما يكمل البرج */
 const padY=twY(TW_N),pad=twPad(twLayers()>=TW_N||!!TWL);pad.position.y=padY;sc.add(pad);
 /* القمر: بعيد كتير بالسما، دايماً ورا البرج من جهة الكاميرا */
 const mm=new THREE.MeshBasicMaterial({color:0xf2efe6,fog:false});const moon=new THREE.Mesh(new THREE.SphereGeometry(20,40,30),mm);sc.add(moon);
 new THREE.TextureLoader().load('space/moon.webp',t=>{t.encoding=THREE.sRGBEncoding;mm.map=t;mm.needsUpdate=true});
 const halo=new THREE.Mesh(new THREE.SphereGeometry(25,24,16),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:.08,depthWrite:false,fog:false}));sc.add(halo);
 return {sc,c,solid,win,slot,hi,padY,moon,halo,pad}}
/* منصة الانطلاق: سطح مثمّن عريض فوق البرج على دعامات، حلقة تحذير صفرا وسودا، فتحة اللهب تحت المركبة، 4 أعمدة إنارة،
   درابزين عالأطراف، وبرج خدمة شبكي بمصعد وذراعين واصلين للمركبة */
function twPad(done){const g=new THREE.Group(),con=new THREE.MeshLambertMaterial({color:0x7d838c}),dk=new THREE.MeshLambertMaterial({color:0x2c3138}),yl=new THREE.MeshLambertMaterial({color:0xf0b52a}),
 st=new THREE.MeshLambertMaterial({color:0xb8bec6}),rd=new THREE.MeshBasicMaterial({color:0xff3322});
 const add=(ge,mt,x,y,z,p)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x,y,z);(p||g).add(o);return o};
 /* الدعامات المايلة من جوانب البرج لطرف السطح */
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,b=add(new THREE.CylinderGeometry(.12,.12,4.2,6),dk,Math.sin(a)*3.6,-1.4,Math.cos(a)*3.6);b.rotation.set(Math.cos(a)*.75,0,-Math.sin(a)*.75)}
 add(new THREE.CylinderGeometry(6,5.6,.7,8),con,0,.35,0).rotation.y=Math.PI/8;
 /* حلقة التحذير: قطع صفرا وسودا */
 for(let k=0;k<24;k++){const a=k/24*6.283,q=add(new THREE.BoxGeometry(1.45,.06,.5),k%2?dk:yl,Math.sin(a)*5.2,.73,Math.cos(a)*5.2);q.rotation.y=a}
 add(new THREE.CylinderGeometry(2.1,2.1,.08,32),dk,0,.74,0);add(new THREE.CylinderGeometry(2.3,2.3,.05,32),yl,0,.72,0);
 /* درابزين */
 for(let k=0;k<16;k++){const a=k/16*6.283;add(new THREE.CylinderGeometry(.05,.05,.9,5),st,Math.sin(a)*5.75,1.15,Math.cos(a)*5.75)}
 const rail=add(new THREE.TorusGeometry(5.75,.05,4,40),st,0,1.6,0);rail.rotation.x=Math.PI/2;
 /* أعمدة الإنارة بالزوايا مع ضو أحمر بيرمش */
 const lights=[];for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,x=Math.sin(a)*4.9,z=Math.cos(a)*4.9;add(new THREE.CylinderGeometry(.1,.14,4.5,6),dk,x,2.95,z);add(new THREE.BoxGeometry(.6,.3,.3),st,x,5.25,z).rotation.y=a;lights.push(add(new THREE.SphereGeometry(.13,8,6),rd,x,5.5,z))}
 /* برج الخدمة الشبكي */
 const TX=4.2,TH=10.5,tw=new THREE.Group();tw.position.set(TX,.7,0);g.add(tw);
 for(const [x,z] of [[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])add(new THREE.BoxGeometry(.14,TH,.14),dk,x,TH/2,z,tw);
 for(let i=0;i<9;i++){const y=.6+i*1.2;for(const r of [0,1,2,3]){const q=add(new THREE.BoxGeometry(1.3,.07,.07),i%2?yl:dk,0,y,0,tw);q.rotation.y=r*Math.PI/2;q.translateZ(.6)}
  const x1=add(new THREE.BoxGeometry(.06,1.65,.06),dk,0,y+.6,-.6,tw);x1.rotation.z=.78;const x2=add(new THREE.BoxGeometry(.06,1.65,.06),dk,0,y+.6,.6,tw);x2.rotation.z=-.78}
 add(new THREE.BoxGeometry(1.5,.15,1.5),dk,0,TH,0,tw);
 const lift=add(new THREE.BoxGeometry(1,.12,1),yl,0,.1,0,tw); /* المصعد */
 const arms=[];for(const y of [4.1,7.6]){const a=new THREE.Group();a.position.set(TX-.6,.7+y,0);g.add(a);add(new THREE.BoxGeometry(2.3,.14,.7),st,-1.15,0,0,a);add(new THREE.BoxGeometry(2.3,.5,.05),dk,-1.15,.3,.35,a);arms.push(a)}
 const s=shipModel();s.scale.setScalar(1.15);s.position.y=.74;g.add(s);
 g.userData={ship:s,lift,arms,lights,TX,deck:.74};
 if(!done){const gm=new THREE.MeshBasicMaterial({color:0x9fe3ff,transparent:true,opacity:.26,depthWrite:false});g.traverse(o=>{if(o.isMesh&&o.material.blending!==THREE.AdditiveBlending)o.material=gm})}
 return g}
var TWL=null; /* إطلاق المركبة (بعد المرحلة 99) */
/* fresh: رقم المرحلة يلي انبنى طابقها هلق (أو null للمشاهدة بس) */
function twShow(done,fresh,launch){if(TWS)return;TWL=launch?{}:null;const L=twLayers();
 const T=twBuild();T.launch=!!launch;T.done=done;T.t=0;T.fresh=fresh&&fresh<=TW_N?fresh-1:-1;T.put=0;T.cubes=[];
 if(T.fresh>=0){/* الطابق الجديد: منخبّي ألواحه وبيركّبهن المقاتل وحدة وحدة */
  const Z=new THREE.Matrix4().makeScale(0,0,0);
  for(let k=0;k<TW_K;k++){const s=T.slot[T.fresh*TW_K+k];if(!s)continue;const mp=new THREE.Matrix4(),mw=new THREE.Matrix4();T.solid.getMatrixAt(s[0],mp);T.win.getMatrixAt(s[1],mw);T.cubes.push({s,mp,mw});T.solid.setMatrixAt(s[0],Z);T.win.setMatrixAt(s[1],Z)}
  T.solid.instanceMatrix.needsUpdate=T.win.instanceMatrix.needsUpdate=true;
  T.hand=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.3),new THREE.MeshLambertMaterial({color:TW_COL[twC(fresh)||1]}));T.sc.add(T.hand);T.hand.visible=false}
 /* المقاتل: منستعيره من المشهد ومنرجّعه بالآخر */
 const hi=T.hi;
 T.mid=T.fresh>=0&&T.fresh<hi; /* طابق بنص البرج (عدت مرحلة قديمة): المقاتل فوق، والطابق بيلمع وبيتبدّل لونه */
 T.fl=T.mid||T.fresh<0?Math.max(0,hi):T.fresh;T.top=T.fresh>=0&&!T.mid?twY(T.fresh)+.06:twY(hi+1)+.08;
 T.pp={par:P.parent,pos:P.position.clone(),ry:P.rotation.y,vis:P.visible};if(P.parent)P.parent.remove(P);T.sc.add(P);P.visible=true;P.position.set(0,T.top,0);P.rotation.y=0;
 if(P.userData)P.userData.run=0;
 TWS=T;document.body.classList.add('inmenu','twon');$('ov').style.display='none';
 const o=document.createElement('div');o.id='twov';const left=TW_N-L;
 o.innerHTML='<h3>'+(T.fresh>=0?tl('🧱 طابق جديد بالبرج!','🧱 A new floor on the tower!'):tl('🗼 برج الانطلاق للقمر','🗼 Your launch tower to the Moon'))+'</h3><p>'+tl('البرج: ','Tower: ')+'<b>'+L+'</b> / '+TW_N+(left>0?tl(' · باقيلك '+left+' طابق لمنصة المركبة',' · '+left+' floors to the rocket pad'):tl(' · منصة المركبة جاهزة! يلّا عالقمر 🌕',' · The rocket pad is ready! Off to the Moon 🌕'))+'</p>'+
  '<div class="twk"><span><i style="background:#9a958a"></i>★</span><span><i style="background:#d5dde6"></i>★★</span><span><i style="background:#ffc23a"></i>★★★</span>'+(NGP>0?'<span><i style="background:#8ff3ff"></i>💎</span>':'')+'</div><small>'+tl('كبسة عالشاشة للمتابعة','Tap to continue')+'</small>';
 document.body.appendChild(o);o.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(TWS&&TWS.t>.6)twEnd()});
 if(T.launch){o.classList.add('launch');o.innerHTML='<h3>'+tl('منصة الانطلاق جاهزة! 🌕','The launch pad is ready! 🌕')+'</h3><b class="cd"></b><small>'+tl('كبسة للتخطّي','Tap to skip')+'</small>';setTimeout(()=>{if(TWS===T)o.classList.add('on')},300)}
 else if(T.fresh>=0)setTimeout(()=>{if(TWS===T)o.classList.add('on')},T.cubes.length*160+2600);else o.classList.add('on');
 twTick(0)}
function twPut(T,q,s){const a=s==null?q.mp:q.mp.clone().multiply(new THREE.Matrix4().makeScale(s,s,s)),b=s==null?q.mw:q.mw.clone().multiply(new THREE.Matrix4().makeScale(s,s,s));
 T.solid.setMatrixAt(q.s[0],a);T.win.setMatrixAt(q.s[1],b);T.solid.instanceMatrix.needsUpdate=T.win.instanceMatrix.needsUpdate=true}
function twEnd(){const T=TWS;if(!T)return;
 for(const q of T.cubes)twPut(T,q); /* إذا تخطّاه بالنص: منكمّل الطابق دغري */
 if(T.fresh>=0){TWV[T.fresh+1]=twC(T.fresh+1);try{localStorage.setItem('mk_tw',JSON.stringify(TWV))}catch(e){}}
 TWL=null;T.sc.remove(P);const pp=T.pp;P.position.copy(pp.pos);P.rotation.y=pp.ry;P.visible=pp.vis;if(pp.par)pp.par.add(P);
 TWS=null;document.body.classList.remove('twon');if(state!=='menu')document.body.classList.remove('inmenu');const o=$('twov');if(o)o.remove();
 T.sc.traverse(o=>{if(o.geometry&&o!==P&&!P.getObjectById(o.id))o.geometry.dispose()});if(T.done)T.done()}
function twTick(dt){const T=TWS;if(!T)return;T.t+=dt;const c=T.c,t=T.t,fy=T.mid?twY(T.fresh):T.top,topY=fy+1.2;
 c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 const rise=Math.min(1,t/2.4),e=rise*rise*(3-2*rise),a=.6+t*.22;
 let y=2+(topY+1-2)*e,r=twR(T.mid?T.fresh:T.fl)+7,look=y-.6;
 const nC=T.cubes.length,tB=2.4,DT=.16,tEnd=tB+nC*DT;
 if(T.fresh>=0&&t>tB&&T.put<nC){/* المقاتل بيرفع لوح، وبيلفّ لمحلّه، وبيركّبه */
  const k=Math.min(nC-1,Math.floor((t-tB)/DT)),f=((t-tB)%DT)/DT;
  while(T.put<k){twPut(T,T.cubes[T.put++]);try{SND.pick()}catch(_){}}
  const q=T.cubes[k],to=new THREE.Vector3().setFromMatrixPosition(q.mp);if(!T.mid)P.rotation.y=Math.atan2(to.x,to.z);
  if(T.mid){twPut(T,q,Math.max(.01,f));if(f>.9&&k===nC-1){twPut(T,q);T.put=nC;try{SND.gem()}catch(_){}}}
  else{T.hand.visible=true;const h0=new THREE.Vector3(Math.sin(P.rotation.y)*.35,T.top+1.25,Math.cos(P.rotation.y)*.35);T.hand.position.lerpVectors(h0,to,f);T.hand.position.y+=Math.sin(f*Math.PI)*.35;T.hand.rotation.y=P.rotation.y;
   if(f>.9&&k===nC-1){twPut(T,q);T.put=nC;T.hand.visible=false;try{SND.pick();SND.gem()}catch(_){}}}}
 if(T.launch&&(T.fresh<0||t>tEnd+.3)){twLaunchTick(T,dt,c);twMoon(T);return}
 /* بالآخر الكاميرا بترجع لورا: البرج كلّه والمنصة، والقمر بعيد بالسما */
 const tOut=T.fresh>=0?tEnd+.4:1.2;if(t>tOut){const o=Math.min(1,(t-tOut)/2.6),eo=o*o*(3-2*o),H=T.padY+12;r+=eo*(H*1.85-r);y+=eo*(H*.55-y);look+=eo*(H*.45-look)}
 c.position.set(Math.sin(a)*r,y,Math.cos(a)*r);c.lookAt(0,look,0);twMoon(T);
 if(T.fresh>=0&&t>tOut+6)twEnd();else if(T.fresh<0&&t>40)twEnd()}
/* القمر بيضل بعيد ورا البرج (من جهة الكاميرا)، عالي بالسما */
function twMoon(T){const c=T.c.position,a=Math.atan2(c.x,c.z)+.13;T.moon.position.set(-Math.sin(a)*1000,T.padY+330,-Math.cos(a)*1000);T.halo.position.copy(T.moon.position);T.moon.rotation.y+=.0005}
/* بعد شاشة الفوز: إذا انضاف طابق أو صار لونه أحسن، منفرجيه قبل الحفرة */
function twAfterWin(f){const s=twC(mission);
 /* المرحلة 99: البرج كمل، المقاتل بيركب المركبة من فوقه وبتطير عالقمر */
 if(mission===TW_N&&UNL&&evacOK()){const go=()=>twShow(()=>twToSpace(),s>(TWV[mission]||0)?mission:null,true);try{pkShow(go)}catch(e){go()}return} /* بطاقة القدرة قبل مشهد الإطلاق */
if(mission<=TW_N&&s>(TWV[mission]||0)&&!isTrain())twShow(()=>f(),mission);else f()}
/* الإطلاق: المصعد بيطلّع المقاتل لذراع المركبة، بيمشي عليها وبيفوت، عدّ تنازلي، والمركبة بتطلع */
function twLaunchTick(T,dt,c){const L=TWL;if(!L)return;L.t=(L.t||0)+dt;const t=L.t,U=T.pad.userData,S=U.ship,D=T.padY+U.deck,cd=$('twov')&&$('twov').querySelector('.cd');
 if(!L.init){L.init=1;T.pad.scale.setScalar(.01);P.visible=true;P.position.set(U.TX,D,1.2);P.rotation.y=-Math.PI/2;if(P.userData)P.userData.run=0;T.hand&&(T.hand.visible=false);try{SND.gem()}catch(_){}}
 /* المنصة بتركب فوق البرج */
 const ps=Math.min(1,t/.8);T.pad.scale.setScalar(.01+.99*(1-Math.pow(1-ps,3)));
 for(const l of U.lights)l.visible=((t*2)|0)%2===0;
 const u=P.userData||{};
 if(t<1)P.position.set(U.TX,D+.1,0);
 else if(t<2.8){const k=(t-1)/1.8,e=k*k*(3-2*k);U.lift.position.y=.1+e*7.6;P.position.set(U.TX,D+.1+e*7.6,0);u.run=0}
 else if(t<4.2){const k=(t-2.8)/1.4;P.position.set(U.TX-.4-k*2.2,D+.1+7.6+.07,0);P.rotation.y=-Math.PI/2;u.run=.3}
 else{if(!L.inS){L.inS=1;u.run=0;try{SND.pick()}catch(_){}}P.visible=false}
 /* العدّ التنازلي، وبعدين الانطلاق */
 const n=t<4.6?'':t<5.6?'3':t<6.6?'2':t<7.6?'1':tl('انطلاق!','Liftoff!');if(cd&&cd.textContent!==n){cd.textContent=n;if(n)try{tone(n.length>2?880:520,n.length>2?1200:520,.18,.2,'square')}catch(_){}}
 if(t>4.6&&t<7.6)shipFlame(S,.15+.1*Math.sin(t*20));
 if(t>=7.6){const k=t-7.6;if(!L.go){L.go=1;try{play('missile',.9,.7);SND.boom()}catch(_){}}for(const a of U.arms)a.rotation.y=Math.min(1.2,k*1.5);shipFlame(S,1);
  S.position.y=U.deck+Math.pow(k,2.2)*3.2;S.rotation.y+=dt*.3;
  if(Math.random()<dt*40){const pf=new THREE.Mesh(new THREE.SphereGeometry(rnd(.5,1.1),6,5),new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.7,depthWrite:false}));pf.position.set(rnd(-1.5,1.5),U.deck+.4,rnd(-1.5,1.5));pf.userData.v=rnd(2,4);T.pad.add(pf);(L.pf=L.pf||[]).push(pf)}}
 for(const pf of L.pf||[]){const a=Math.atan2(pf.position.x,pf.position.z);pf.position.x+=Math.sin(a)*pf.userData.v*dt;pf.position.z+=Math.cos(a)*pf.userData.v*dt;pf.scale.multiplyScalar(1+dt*.9);pf.material.opacity=Math.max(0,pf.material.opacity-dt*.25)}
 /* الكاميرا: لقطة للمنصة، وبعدين بتلحق المركبة لفوق باتجاه القمر */
 const sy=T.padY+S.position.y,a=.9+t*.08,r=t<7.6?27-Math.min(5,t*.7):22+Math.min(14,(t-7.6)*3);
 c.position.set(Math.sin(a)*r,t<7.6?T.padY+6+Math.min(3,t*.4):Math.max(T.padY+9,sy-8),Math.cos(a)*r);c.lookAt(0,t<7.6?T.padY+4.5:sy+4+Math.min(20,(t-7.6)*3),0);
 if(t>11.5&&!L.out){L.out=1;const f=document.createElement('div');f.id='twfade';document.body.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));setTimeout(()=>{if(TWS===T)twEnd()},900)}
 if(t>14)twEnd()}
/* بعد مشهد الإطلاق: منكمّل بالرحلة بين الكواكب للقمر (نفس رحلة المركبة الموجودة)، والمركبة طالعة من مكان المقاتل */
function twToSpace(){hide();const f=$('twfade');try{evStart();const E=EV;if(!E||E.k!=='ship'){openPortal();return}E.m.position.set(P.position.x,0,P.position.z);evBoard();E.pk=2;sty('perk','display','none');toast(tl('الوجهة: القمر 🌕','Destination: the Moon 🌕'),3000)}catch(e){console.warn(e);openPortal()}
 if(f){f.classList.remove('on');setTimeout(()=>f.remove(),900)}}
/* ===== لمسات سينمائية للطقس =====
   1) أشعة ضو بالهوا (ليل / ضباب / عاصفة): فلاش المقاتل، ضواو السيارة والدبابة، وكشّاف الهليكوبتر. مخروط شفاف بشيدر خفيف (مش حساب ضو حقيقي)
   2) أرض مبلولة بالعاصفة: الأرض أغمق ولامعة، بقع مي بتعكس السما والبرق، ودواير نقط المطر عالأرض */
const BEAMM=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0xfff0c8)},k:{value:1}},
 vertexShader:'varying float vT;varying vec3 vN,vV;varying float vD;void main(){vT=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vD=-mv.z;gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 c;uniform float k;varying float vT;varying vec3 vN,vV;varying float vD;void main(){float e=abs(dot(vN,vV));float a=pow(vT,1.5)*pow(e,.8)*.42*k*clamp(1.2-vD/90.,0.,1.);gl_FragColor=vec4(c,a);}',
 transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const _bg={};
/* شعاع: الراس عند الضو، وبيفتح لقدّام (+z) وبيميل لتحت شوي */
function beam(len,r,tilt){const k=len+'_'+r+'_'+tilt;if(!_bg[k]){const g=new THREE.ConeGeometry(r,len,20,1,true);g.translate(0,-len/2,0);g.rotateX(-Math.PI/2);g.rotateX(tilt||0);_bg[k]=g}
 const m=new THREE.Mesh(_bg[k],BEAMM);m.renderOrder=4;m.frustumCulled=false;m.visible=false;return m}
const FLB=beam(7.5,1.7,.24);scene.add(FLB); /* فلاش المقاتل */
function vehBeams(V,list){if(!V||!V.m)return null;const m=V.m;if(!m.userData.bm){m.userData.bm=list.map(([x,y,z,l,r,t])=>{const b=beam(l,r,t);b.position.set(x,y,z);m.add(b);return b})}return m.userData.bm}
let PUD=null,WETM=null,GNDM=null;
function fxClear(){if(PUD){scene.remove(PUD.g);PUD=null}if(GNDM){ground.material=GNDM;GNDM=null}}
const PUDM=new THREE.ShaderMaterial({uniforms:{sky:{value:new THREE.Color()},fl:{value:0},t:{value:0}},
 vertexShader:'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 sky;uniform float fl,t;varying vec2 vU;varying vec3 vW;void main(){vec2 q=vU-.5;float d=length(q)*2.;float edge=1.-smoothstep(.55,1.,d);'+
  'vec3 v=normalize(cameraPosition-vW);float fr=.35+.65*pow(1.-v.y,2.);float rip=.5+.5*sin(length(vW.xz*3.1+vec2(sin(t*.7),cos(t*.9)))*9.-t*6.);'+
  'float hl=pow(max(0.,1.-abs(q.x*1.6+q.y*.9+.25)),14.)*.18;vec3 col=mix(sky*.42,sky*.95,fr)+rip*.03+hl+fl*vec3(.75,.8,.95)*fr;gl_FragColor=vec4(col,edge*.72);}',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
function pudBuild(){const g=new THREE.Group();scene.add(g);const geo=new THREE.CircleGeometry(1,24);let n=0;const P0=[];
 for(let i=0;i<220&&n<(QM==='low'?18:32);i++){const x=rnd(-44,44),z=rnd(-44,44),r=rnd(.9,2.6);if(!free(x,z,r+.5)||cov.some(o=>inside(o,x,z,r+.5)))continue;
  const m=new THREE.Mesh(geo,PUDM);m.rotation.x=-Math.PI/2;m.rotation.z=rnd(0,6);m.scale.set(r,r*rnd(.45,.8),1);m.position.set(x,.025,z);m.renderOrder=1;g.add(m);P0.push(m);n++}
 /* دواير نقط المطر */
 const rt=tex(64,(c,s)=>{c.strokeStyle='rgba(220,235,255,.9)';c.lineWidth=3;c.beginPath();c.arc(s/2,s/2,s/2-3,0,6.283);c.stroke()}),rm=new THREE.MeshBasicMaterial({map:rt,transparent:true,depthWrite:false,opacity:.5});
 const rs=[];for(let i=0;i<(QM==='low'?20:40);i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),rm.clone());m.rotation.x=-Math.PI/2;m.position.y=.04;m.userData.t=Math.random();g.add(m);rs.push(m)}
 PUD={g,rs}}
function fxTick(dt){objTick(dt);const live=state!=='menu'&&!!WX&&!TWS,night=live&&WX==='night',storm=live&&WX==='storm',fog=live&&WX==='fog',dark=night||storm||fog;
 BEAMM.uniforms.k.value=night?1:storm?.8:.55;
 /* فلاش المقاتل (بالليل بس، متل بقعة الضو عالأرض) */
 FLB.visible=night&&P.visible&&!(CAR&&CAR.on)&&!heliOn()&&!tankOn();if(FLB.visible){const p=P.position,a=P.rotation.y;FLB.position.set(p.x+Math.sin(a)*.35,(p.y>.3?p.y:0)+1.3,p.z+Math.cos(a)*.35);FLB.rotation.set(0,a,0)}
 for(const [V,L] of [[CAR,[[-.55,.95,1.95,15,2.4,.07],[.55,.95,1.95,15,2.4,.07]]],[TANK,[[-1.1,1.4,4.1,16,2.6,.06],[1.1,1.4,4.1,16,2.6,.06]]],[HELI,[[0,-.2,1.6,22,3.6,.85]]]]){
  if(!V||!V.m)continue;const on=dark&&V.m.visible&&!V.dead&&(V===HELI?V.on:true);const bs=on||V.m.userData.bm?vehBeams(V,L):null;if(bs)for(const b of bs)b.visible=on}
 /* العاصفة: أرض مبلولة وبقع مي */
 if(storm){if(!GNDM){GNDM=ground.material;if(!WETM||WETM.map!==GNDM.map)WETM=new THREE.MeshPhongMaterial({map:GNDM.map,color:0xb4b9bf,specular:0x5a6470,shininess:30});ground.material=WETM}
  if(!PUD)pudBuild();PUDM.uniforms.t.value+=dt;PUDM.uniforms.sky.value.copy(scene.background);PUDM.uniforms.fl.value=BOLTF>0?1:Math.max(0,PUDM.uniforms.fl.value-dt*4);
  const c=cam.position;for(const m of PUD.rs){let u=m.userData.t+dt*2.2;if(u>=1){u=0;m.position.x=c.x+rnd(-12,12);m.position.z=c.z+rnd(-14,4)}m.userData.t=u;m.scale.setScalar(.25+u*.95);m.material.opacity=.7*(1-u)}}
 else if(PUD||GNDM)fxClear()}
/* ===== مؤشّر الهدف: سهم ذهبي على طرف الشاشة بيدلّ وين تروح (الباب، وبعدين القاعدة)، ولما يكون الهدف بالشاشة بيصير علامة فوقه مع المسافة.
   اللاعب الجديد كان يوقف عند السور ويطخ عالحيط لأنه ما بيعرف وين الباب ===== */
const OBJP={el:null,v:new THREE.Vector3(),t:0};
function objTarget(){if(state!=='play'||!base||TWS)return null;if(typeof bossOn!=='undefined'&&bossOn)return null;
 if(P.userData.climb||(typeof heliOn==='function'&&heliOn())||(typeof jetOn==='function'&&jetOn()))return null;
 if(!gate.open&&!breach&&gate.c)return[gate.c.x,gate.c.z,'🏰'];if(base.hp>0)return[base.position.x,base.position.z,'🎯'];return null}
function objTick(dt){let el=OBJP.el;if(!el){el=OBJP.el=document.createElement('div');el.id='objp';el.innerHTML='<i></i><b></b>';document.body.appendChild(el)}
 const T=objTarget();if(!T||document.body.classList.contains('cining')){if(el.style.display!=='none')el.style.display='none';return}
 const d=Math.hypot(T[0]-P.position.x,T[1]-P.position.z);if(d<(T[2]==='🏰'?6:14)){el.style.display='none';return}
 const v=OBJP.v.set(T[0],T[2]==='🏰'?3.6:5,T[1]).project(cam),W=innerWidth,Hh=innerHeight;let x=v.x,y=v.y;const bh=v.z>1;if(bh){x=-x;y=-y}
 const on=!bh&&Math.abs(x)<.82&&y<.55&&y>-.5;let px,py,rot;
 if(on){px=(x+1)/2*W;py=(1-y)/2*Hh;rot=90}else{const a=Math.atan2(y,x),ex=.84,ey=.5;let k=Math.min(ex/Math.max(1e-4,Math.abs(Math.cos(a))),ey/Math.max(1e-4,Math.abs(Math.sin(a))));if(!isFinite(k))k=.5;
  px=(Math.cos(a)*k+1)/2*W;py=(1-(Math.sin(a)*k+.05))/2*Hh;rot=-a*180/Math.PI}
 el.style.display='block';el.className=on?'on':'';el.style.transform='translate('+(px|0)+'px,'+(py|0)+'px)';el.firstChild.style.transform='rotate('+rot.toFixed(1)+'deg)';
 OBJP.t-=dt;if(OBJP.t<=0){OBJP.t=.25;el.lastChild.textContent=T[2]+' '+Math.round(d)+(LANG==='en'?'m':'م')}}
