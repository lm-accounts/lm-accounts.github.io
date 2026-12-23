/* LM Accounts bilingual English/Arabic language switch. */
(() => {
  'use strict';
  const translations = {
    'Services':'الخدمات','Pricing':'الأسعار','How it works':'كيف نعمل','About':'من نحن','Client Forms':'نماذج العملاء','Get in touch':'تواصل معنا',
    'TAX SUPPORT FOR SELF-EMPLOYED DRIVERS':'دعم ضريبي للسائقين العاملين لحسابهم الخاص',
    'Your tax return,':'إقرارك الضريبي،','made simpler.':'بكل سهولة.','Straightforward Self Assessment support for taxi, private hire and delivery drivers across the UK.':'دعم واضح لإعداد الإقرار الضريبي لسائقي سيارات الأجرة والنقل الخاص والتوصيل في جميع أنحاء المملكة المتحدة.',
    'Message us on WhatsApp':'راسلنا عبر واتساب','Know what to expect.':'اعرف ما تتوقعه.','Explore services ↓':'استعرض الخدمات ↓','Practical support for':'دعم عملي','your working life.':'لحياتك المهنية.','Facebook ↗':'فيسبوك ↗','Instagram ↗':'إنستغرام ↗','Back to top ↑':'العودة إلى الأعلى ↑','LM Accounts. All rights reserved.':'LM Accounts. جميع الحقوق محفوظة.','✓ Driver-focused support':'✓ دعم مخصص للسائقين','✓ Clear pricing':'✓ أسعار واضحة','✓ UK-wide enquiries':'✓ نستقبل الاستفسارات من جميع أنحاء المملكة المتحدة',
    'LM ACCOUNTS':'LM ACCOUNTS','MAKING TAX SIMPLE':'نجعل الضرائب بسيطة',
    'TAXI':'تاكسي','SELF ASSESSMENT':'الإقرار الضريبي','Fixed advertised price':'سعر معلن وثابت','SUPPORT FOR DRIVERS WORKING WITH':'ندعم السائقين العاملين مع','PLUS MORE':'بالإضافة إلى منصات أخرى','DRIVER PLATFORMS':'منصات السائقين','Taxi':'سيارات الأجرة',
    'WHAT WE DO':'ما نقدمه','Practical support for your working life.':'دعم عملي لحياتك المهنية.','Tax admin can be confusing when you\'re busy earning. We help make the process clearer.':'قد تكون الإجراءات الضريبية مربكة أثناء انشغالك بالعمل. نساعدك على فهمها وإتمامها بوضوح.',
    'LM ACCOUNTS · TAX CALENDAR':'LM Accounts · التقويم الضريبي','Your tax deadlines':'مواعيدك الضريبية','LIVE':'مباشر','TODAY · UK DATE':'تاريخ اليوم · المملكة المتحدة','LIVE UK TIME':'الوقت المباشر في المملكة المتحدة',
    'SELF ASSESSMENT RETURN DEADLINES':'مواعيد الإقرار الضريبي','Tax year ':'السنة الضريبية ','Paper return':'الإقرار الورقي','Online return':'الإقرار الإلكتروني','Expired':'انتهى الموعد','days left':'أيام متبقية','1 day left':'يوم واحد متبقٍ','Due today':'مستحق اليوم',
    'MTD QUARTERLY UPDATE DEADLINES':'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي','Q1 · to 5 July':'الربع الأول · حتى ٥ يوليو','Q2 · to 5 October':'الربع الثاني · حتى ٥ أكتوبر','Q3 · to 5 January':'الربع الثالث · حتى ٥ يناير','Q4 · to 5 April':'الربع الرابع · حتى ٥ أبريل',
    'Standard tax-year update periods for taxpayers required to use MTD for Income Tax. Your circumstances or accounting period may affect which dates apply.':'هذه هي الفترات القياسية للتحديثات الضريبية للمكلّفين الملزمين باستخدام نظام الضرائب الرقمي لضريبة الدخل. قد تختلف المواعيد بحسب ظروفك أو فترتك المحاسبية.',
    'HMRC Self Assessment dates ↗':'مواعيد الإقرار الضريبي لدى هيئة الإيرادات والجمارك البريطانية ↗','HMRC MTD update dates ↗':'مواعيد تحديثات نظام الضرائب الرقمي لدى هيئة الإيرادات والجمارك البريطانية ↗','UK date and time update automatically every second.':'يتم تحديث تاريخ ووقت المملكة المتحدة تلقائيًا كل ثانية.',
    'Self Assessment':'الإقرار الضريبي','Preparation support for self-employed drivers, including income and allowable business expense information.':'دعم إعداد الإقرار الضريبي للسائقين العاملين لحسابهم الخاص، بما يشمل معلومات الدخل ومصروفات العمل المسموح بخصمها.','Ask about a tax return →':'استفسر عن الإقرار الضريبي ←','Ask about a tax return':'استفسر عن الإقرار الضريبي',
    'Making Tax Digital support':'دعم نظام الضرائب الرقمي','Help understanding quarterly digital record-keeping and submission requirements, where applicable.':'مساعدة في فهم متطلبات حفظ السجلات الرقمية والتقديم ربع السنوي، عند انطباقها.','Ask about MTD →':'استفسر عن نظام الضرائب الرقمي ←','Ask about MTD':'استفسر عن نظام الضرائب الرقمي',
    'Tax and expenses guidance':'إرشادات الضرائب والمصروفات','Practical explanations of business income, records and expenses that may be allowable under tax rules.':'شرح عملي لدخل العمل والسجلات والمصروفات التي قد يُسمح بخصمها وفقًا للقواعد الضريبية.','Make an enquiry →':'أرسل استفسارًا ←','Make an enquiry':'أرسل استفسارًا',
    'SIMPLE PRICING':'أسعار واضحة','Know what to expect.':'اعرف التكلفة مسبقًا.','Clear starting prices for the services currently advertised by LM Accounts.':'أسعار واضحة للخدمات التي تعلن عنها LM Accounts حاليًا.','Per tax return':'لكل إقرار ضريبي','For self-employed drivers':'للسائقين العاملين لحسابهم الخاص','Income and allowable expense information':'معلومات الدخل والمصروفات المسموح بخصمها','Preparation and submission support':'دعم إعداد الإقرار وتقديمه','Ongoing support with questions relating to your tax return':'دعم مستمر للإجابة عن الأسئلة المتعلقة بإقرارك الضريبي','Practical tax guidance and clear explanations throughout the service':'إرشادات ضريبية عملية وشروحات واضحة طوال فترة الخدمة','Choose this package':'اختر هذه الباقة',
    'MTD QUARTERLY SUBMISSION':'تقديم تحديث ربع سنوي لنظام الضرائب الرقمي','Per quarterly submission':'لكل تقديم ربع سنوي','£120 total for four submissions per tax year':'الإجمالي ١٢٠ جنيهًا إسترلينيًا لأربعة تقديمات خلال السنة الضريبية','For clients requiring quarterly support':'للعملاء الذين يحتاجون إلى دعم ربع سنوي','Subject to eligibility and agreed scope':'وفقًا لشروط الأهلية ونطاق الخدمة المتفق عليه','Ask us about your circumstances':'اسألنا عن حالتك','Ask about MTD':'استفسر عن نظام الضرائب الرقمي',
    'FULL-YEAR COMPREHENSIVE PACKAGE':'الباقة الشاملة للسنة الضريبية كاملة','Total for one tax year':'الإجمالي لسنة ضريبية واحدة','One Self Assessment tax return':'إقرار ضريبي واحد','Four MTD quarterly submissions':'أربعة تقديمات ربع سنوية لنظام الضرائب الرقمي','Ongoing support throughout the tax year':'دعم مستمر طوال السنة الضريبية','Answers to relevant tax questions and practical guidance on your included services':'إجابات عن الأسئلة الضريبية ذات الصلة وإرشادات عملية بشأن الخدمات المشمولة','£40 less than booking these separately':'أقل بـ٤٠ جنيهًا من حجز هذه الخدمات بشكل منفصل',
    'RECOMMEND LM ACCOUNTS':'رشّح LM Accounts','Good service is worth sharing.':'الخدمة الجيدة تستحق المشاركة.','Know a taxi, private hire or delivery driver who could use tax support? Recommend LM Accounts and receive a discount as a thank-you when they become a paying client.':'هل تعرف سائق سيارة أجرة أو نقل خاص أو توصيل يحتاج إلى دعم ضريبي؟ رشّح LM Accounts واحصل على خصم تقديرًا لك عندما يصبح الشخص عميلًا يدفع مقابل الخدمة.','YOUR REFERRAL REWARD':'مكافأتك عن كل ترشيح','OFF YOUR NEXT SERVICE':'خصم على خدمتك التالية','For every successful referral.':'عن كل ترشيح ناجح.','Share our details':'شارك بياناتنا','Tell a friend, colleague or fellow driver about LM Accounts.':'أخبر صديقًا أو زميلًا أو سائقًا آخر عن LM Accounts.','They become a client':'يصبح عميلًا لدينا','Ask them to mention your name when they contact us. A referral is successful once they purchase a paid service.':'اطلب منه ذكر اسمك عند التواصل معنا. ويُعد الترشيح ناجحًا عند شرائه خدمة مدفوعة.','Get £5 off':'احصل على خصم ٥ جنيهات','We apply £5 off your next LM Accounts service for each successful referral.':'نخصم ٥ جنيهات من خدمتك التالية لدى LM Accounts عن كل ترشيح ناجح.',

    'Reviews':'آراء العملاء','Tax calculator':'حاسبة الضرائب',
    'CLIENT FEEDBACK':'آراء العملاء','What clients say about LM Accounts.':'ماذا يقول عملاؤنا عن LM Accounts.','Real feedback shared by clients who have used our services.':'آراء حقيقية من عملاء استفادوا من خدماتنا.','Google review':'مراجعة على Google','Amazon Flex driver':'سائق Amazon Flex','Client feedback':'رأي عميل','Client recommendation':'توصية من عميل',
    'FEATURED CLIENT REVIEW':'مراجعة مميزة من أحد العملاء','MORE CLIENT FEEDBACK':'آراء إضافية من العملاء','Three more experiences shared by clients':'ثلاث تجارب أخرى شاركها عملاؤنا','Five-star feedback from LM Accounts clients':'تقييمات بخمس نجوم من عملاء LM Accounts','Read all Google reviews':'اقرأ جميع مراجعات Google','Write us a review':'اكتب لنا مراجعة','Google':'Google',
    'One of the best experiences I’ve had with an accounting firm here in the UK.':'كانت من أفضل التجارب التي خضتها مع مكتب محاسبة في المملكة المتحدة.','High professionalism and extreme precision in managing accounts.':'احترافية عالية ودقة كبيرة في إدارة الحسابات.','The accountant is excellent and respectable. I recommend dealing with him for peace of mind.':'المحاسب ممتاز ومحترم، وأنصح بالتعامل معه براحة واطمئنان.',
    'FREE TAX ESTIMATOR · 2026/27':'حاسبة تقديرية مجانية للضرائب · ٢٠٢٦/٢٧','Estimate your tax and National Insurance.':'احسب تقدير ضريبة الدخل والتأمين الوطني.','Enter your annual self-employed income and allowable business expenses to see an estimate of your profit, Income Tax and Class 4 National Insurance.':'أدخل إجمالي دخلك السنوي من العمل الحر ومصروفات العمل المسموح بخصمها للحصول على تقدير للربح وضريبة الدخل والتأمين الوطني من الفئة الرابعة.',
    'Your figures':'بياناتك','Use figures for the full 2026/27 tax year.':'أدخل أرقام السنة الضريبية كاملة ٢٠٢٦/٢٧.','Annual business income (£)':'إجمالي دخل العمل السنوي (£)','Total self-employed turnover before expenses.':'إجمالي إيرادات العمل الحر قبل خصم المصروفات.','Total allowable business expenses (£)':'إجمالي مصروفات العمل المسموح بخصمها (£)','Only include expenses allowable under HMRC rules.':'أدرج المصروفات التي تسمح قواعد HMRC بخصمها فقط.','Where do you pay Income Tax?':'أين تدفع ضريبة الدخل؟','England, Wales or Northern Ireland':'إنجلترا أو ويلز أو أيرلندا الشمالية','Scotland':'اسكتلندا','Calculate my estimate':'احسب التقدير','Clear':'مسح','This calculator is for self-employed sole traders. Enter annual figures, not weekly or monthly amounts.':'هذه الحاسبة مخصصة للعاملين لحسابهم الخاص بصفتهم تجارًا فرديين. أدخل الأرقام السنوية وليس الأسبوعية أو الشهرية.',
    'YOUR ESTIMATE':'تقديرك','Estimated tax summary':'ملخص الضريبة التقديرية','Estimated taxable profit':'الربح الخاضع للضريبة (تقديريًا)','Estimated Income Tax':'ضريبة الدخل التقديرية','Class 4 National Insurance':'التأمين الوطني من الفئة الرابعة','Total estimated tax and NI':'إجمالي الضريبة والتأمين الوطني التقديري','Estimated profit after tax and NI':'الربح التقديري بعد الضريبة والتأمين الوطني','Enter both amounts and select your tax region to calculate an estimate.':'أدخل المبلغين وحدد منطقتك الضريبية لحساب التقدير.',
    'Important — this is an estimate, not a tax return or personal tax calculation.':'مهم — هذا تقدير عام وليس إقرارًا ضريبيًا أو حسابًا ضريبيًا شخصيًا.','It uses 2026/27 Income Tax rates and self-employed Class 4 National Insurance rates. It assumes your self-employed profit is your only taxable income and that you receive the standard Personal Allowance. It does not include student loans, pension contributions, other income, tax reliefs, trading allowance, capital allowances, losses, payments on account or voluntary Class 2 contributions. Your actual position may be different.':'تستخدم الحاسبة معدلات ضريبة الدخل ومعدلات التأمين الوطني من الفئة الرابعة للعاملين لحسابهم الخاص للسنة الضريبية ٢٠٢٦/٢٧. وتفترض أن ربحك من العمل الحر هو دخلك الوحيد الخاضع للضريبة وأنك تستحق الإعفاء الشخصي القياسي. ولا تشمل قروض الطلاب أو اشتراكات المعاشات أو مصادر الدخل الأخرى أو الإعفاءات الضريبية أو إعفاء الألف جنيه الخاص بالتجارة أو بدلات رأس المال أو الخسائر أو الدفعات المقدمة أو اشتراكات الفئة الثانية الاختيارية. وقد تختلف حالتك الفعلية.','Class 2 National Insurance is treated as paid if profits are at least £7,105. Below that level, voluntary Class 2 contributions may be available and are not included in this estimate.':'يُعامل التأمين الوطني من الفئة الثانية على أنه مدفوع إذا بلغ الربح ٧٬١٠٥ جنيهات إسترلينية على الأقل. وإذا كان الربح أقل من ذلك، فقد يكون من الممكن دفع اشتراكات اختيارية من الفئة الثانية، وهي غير مشمولة في هذا التقدير.','HMRC Income Tax rates ↗':'معدلات ضريبة الدخل لدى HMRC ↗','HMRC self-employed NI rates ↗':'معدلات التأمين الوطني للعاملين لحسابهم الخاص لدى HMRC ↗','HMRC allowable expenses ↗':'المصروفات المسموح بخصمها لدى HMRC ↗'
,
        'THE PROCESS':'الخطوات','Getting started is simple.':'البدء معنا سهل.','Get in touch':'تواصل معنا','Tell us what work you do and what tax support you need.':'أخبرنا بطبيعة عملك ونوع الدعم الضريبي الذي تحتاج إليه.','We explain what\'s needed':'نوضح لك المطلوب','We\'ll outline the information and records needed before starting.':'سنوضح المعلومات والسجلات المطلوبة قبل البدء.','Agree the service':'نتفق على الخدمة','We\'ll confirm the scope, price and next steps with you.':'سنؤكد لك نطاق الخدمة والسعر والخطوات التالية.',
    'YOUR LM ACCOUNTS CONTACT':'جهة التواصل في LM Accounts',
    'ABOUT LM ACCOUNTS':'عن LM Accounts',
    'Built by a driver, for drivers.':'أسّسها سائق من أجل السائقين.',
    "At LM Accounts, we understand that being self-employed is about more than earning money. It's about long hours, rising running costs, fuel expenses, vehicle maintenance, keeping records and making sure your hard-earned money is managed properly.":'في LM Accounts، ندرك أن العمل لحسابك الخاص لا يقتصر على كسب المال فحسب؛ بل يشمل ساعات عمل طويلة، وارتفاع تكاليف التشغيل، ومصاريف الوقود، وصيانة المركبة، والاحتفاظ بالسجلات، والتأكد من إدارة الأموال التي تعبت في كسبها بالشكل الصحيح.',
    'YEARS AS A TAXI DRIVER':'سنوات من العمل سائق تاكسي',
    'TAXI COMPANIES':'شركات تاكسي',
    'YEARS OF TAX RETURN EXPERIENCE':'سنوات من الخبرة في الإقرارات الضريبية',
    'Before establishing LM Accounts, I spent seven years working as a taxi driver, gaining first-hand experience of the challenges that come with the job. Having worked with five different taxi companies, I understand the realities of the industry, the pressures drivers face and how difficult it can be to keep on top of everything while trying to make a living.':'قبل تأسيس LM Accounts، عملت سائق تاكسي لمدة سبع سنوات، واكتسبت خلالها خبرة مباشرة بالتحديات المرتبطة بهذه المهنة. كما عملت مع خمس شركات تاكسي مختلفة، ولذلك أفهم واقع هذا القطاع والضغوط التي يواجهها السائقون، ومدى صعوبة متابعة كل هذه الأمور أثناء السعي لكسب الرزق.',
    'Alongside my driving experience, I have five years of experience dealing with self-employed tax returns and managing income and business expenses.':'إلى جانب خبرتي في القيادة، لدي خمس سنوات من الخبرة في التعامل مع الإقرارات الضريبية للعاملين لحسابهم الخاص وإدارة الدخل ومصروفات العمل.',
    "I've been in your position. I understand the challenges because I've faced many of them myself.":'لقد مررت بالتجربة بنفسي. وأفهم هذه التحديات لأنني واجهت الكثير منها شخصيًا.',
    "That's why I established LM Accounts: to provide practical, affordable and straightforward tax support for taxi, private hire and delivery drivers.":'لهذا أسست LM Accounts لتقديم دعم ضريبي عملي وبأسعار مناسبة وبطريقة واضحة لسائقي سيارات الأجرة والنقل الخاص والتوصيل.',
    'Whether you drive for Uber, Bolt, Deliveroo, Just Eat, Amazon Flex or work independently, my aim is to make dealing with your tax responsibilities less stressful and easier to understand.':'سواء كنت تعمل مع Uber أو Bolt أو Deliveroo أو Just Eat أو Amazon Flex، أو تعمل بشكل مستقل، فإن هدفي هو جعل التعامل مع التزاماتك الضريبية أقل إرهاقًا وأسهل فهمًا.',
    'I believe every driver deserves clear explanations, fair pricing and someone who understands the nature of their work.':'أؤمن بأن كل سائق يستحق شروحات واضحة وأسعارًا عادلة وشخصًا يفهم طبيعة عمله.',
    'LM Accounts – Making Tax Simple.':'LM Accounts – Making Tax Simple.',
    'Your work. Your challenges. Understood.':'عملك. تحدياتك. نحن نفهمها.',
    'Personal support. Clear explanations.':'دعم شخصي وشروحات واضحة.',
    'LM Accounts focuses on practical tax-return support for self-employed taxi, private hire and delivery drivers. I aim to make the process clear, organised and straightforward, with a direct point of contact throughout.':'تركّز LM Accounts على تقديم دعم عملي للإقرارات الضريبية لسائقي سيارات الأجرة والنقل الخاص والتوصيل العاملين لحسابهم الخاص. أهدف إلى جعل الإجراءات واضحة ومنظمة ومباشرة، مع توفير جهة اتصال محددة طوال فترة الخدمة.',
    'We will explain the service being provided and any limitations before accepting an engagement.':'سنوضح الخدمة المقدمة وأي حدود أو استثناءات متعلقة بها قبل قبول التكليف.',

    'LET\'S TALK':'لنتحدث','Need help with your tax return?':'هل تحتاج إلى مساعدة بشأن إقرارك الضريبي؟','Send us a message and tell us briefly what you need help with. Please don\'t send your National Insurance number, UTR, passwords or tax documents through an ordinary WhatsApp message or this website.':'أرسل لنا رسالة واشرح بإيجاز نوع المساعدة التي تحتاج إليها. يُرجى عدم إرسال رقم التأمين الوطني أو الرقم الضريبي أو كلمات المرور أو المستندات الضريبية عبر رسالة واتساب عادية أو من خلال هذا الموقع.','WhatsApp:':'واتساب:','FOLLOW US ON':'تابعنا على','Email':'البريد الإلكتروني','or email':'أو البريد الإلكتروني','WhatsApp':'واتساب','Facebook ↗':'فيسبوك ↗','Instagram ↗':'إنستغرام ↗','Back to top ↑':'العودة إلى الأعلى ↑','Home':'الرئيسية','All rights reserved.':'جميع الحقوق محفوظة.',
    'LM ACCOUNTS · CLIENT DETAILS':'LM Accounts · بيانات العميل','Complete your client form.':'أكمل نموذج بيانات العميل.','Choose the language you prefer. The form will open securely through Google Forms, where you can enter and submit your information online.':'اختر اللغة التي تفضلها. سيتم فتح النموذج بأمان عبر نماذج Google، حيث يمكنك إدخال معلوماتك وإرسالها عبر الإنترنت.','ENGLISH':'الإنجليزية','Tax Return 25/26 Questionnaire Form':'استبيان الإقرار الضريبي ٢٥/٢٦','Complete the questionnaire for your 2025/26 Self Assessment tax return.':'أكمل الاستبيان الخاص بإقرارك الضريبي للسنة الضريبية ٢٠٢٥/٢٦.','Open questionnaire ↗':'افتح الاستبيان ↗','Need help completing the form?':'هل تحتاج إلى مساعدة في تعبئة النموذج؟','Message LM Accounts on WhatsApp':'راسل LM Accounts عبر واتساب','Please use the Google Form to provide the requested information. Do not send passwords, sign-in codes or online banking details.':'يرجى استخدام نموذج Google لتقديم المعلومات المطلوبة. لا ترسل كلمات المرور أو رموز تسجيل الدخول أو بيانات الخدمات المصرفية عبر الإنترنت.',
'Write us a Google review':'اكتب لنا مراجعة على Google','Google review':'مراجعة على Google','Google review ↗':'مراجعة على Google ↗','Google customer review':'مراجعة من أحد عملاء Google',
    'Excellent service! Very professional, helpful, and friendly. My tax return was handled smoothly and efficiently, and everything was explained clearly. I really appreciate the support and would highly recommend their services to anyone looking for help with tax returns. Thank you for the great service!':'خدمة ممتازة! احترافية عالية ومساعدة وودودة. تم التعامل مع إقراري الضريبي بسلاسة وكفاءة، وتم شرح كل شيء بوضوح. أقدّر الدعم كثيرًا وأوصي بخدماتهم بشدة لكل من يحتاج إلى مساعدة في الإقرارات الضريبية. شكرًا لكم على الخدمة الرائعة!',
    'An excellent experience with the team. High professionalism and extreme precision in managing accounts. I highly recommend working with them.':'تجربة ممتازة مع الفريق. احترافية عالية ودقة كبيرة في إدارة الحسابات. أوصي بشدة بالتعامل معهم.',
    'The accountant is excellent and respectable, and I advise everyone to deal with him for peace of mind.':'المحاسب ممتاز ومحترم، وأنصح الجميع بالتعامل معه لراحة البال.',
    'Honestly, my experience with LM Accounts has been absolutely fantastic! They helped me with my tax return as an Amazon Flex delivery driver, and the whole process was incredibly smooth, professional and straightforward, from the very first step right through to completion.':'كانت تجربتي مع LM Accounts رائعة بكل صراحة! ساعدوني في إعداد إقراري الضريبي بصفتي سائق توصيل لدى Amazon Flex، وكانت العملية سلسة واحترافية وواضحة تمامًا منذ الخطوة الأولى وحتى الانتهاء.',
    'Alighafoor Ahmed':'Alighafoor Ahmed','Sameh Hassani':'Sameh Hassani','Rami Shublaq':'Rami Shublaq','Amazon Flex driver':'سائق Amazon Flex',
    "FAQs":"الأسئلة الشائعة",
    "15 questions. Clear answers.":"١٥ سؤالًا وإجابات واضحة.",
    "Practical answers for self-employed taxi, private hire and delivery drivers across the UK. Browse a topic or search all 15 questions.":"إجابات عملية للسائقين العاملين لحسابهم الخاص في سيارات الأجرة والنقل الخاص والتوصيل في جميع أنحاء المملكة المتحدة. اختر موضوعًا أو ابحث ضمن الأسئلة الخمسة عشر.",
    "Getting to know LM Accounts":"التعرّف على LM Accounts",
    "Platform income and records":"دخل المنصات والسجلات",
    "Vehicles, work and Self Assessment":"المركبات والعمل والإقرار الضريبي",
    "Deadlines and tax bills":"المواعيد النهائية والفواتير الضريبية",
    "Making Tax Digital and getting started":"نظام الضرائب الرقمي والبدء بالخدمة",
    "LM ACCOUNTS · DRIVER SUPPORT":"LM ACCOUNTS · دعم السائقين",
    "Showing 3 of 15 questions":"عرض ٣ من أصل ١٥ سؤالًا",
    "No matching questions. Try another keyword or choose a topic.":"لم نعثر على أسئلة مطابقة. جرّب كلمة أخرى أو اختر موضوعًا مختلفًا.",
    "15 Q&A":"١٥ سؤالًا وجوابًا",
    "01 / DRIVER GUIDE":"٠١ / دليل السائق",
    "02 / DRIVER GUIDE":"٠٢ / دليل السائق",
    "03 / DRIVER GUIDE":"٠٣ / دليل السائق",
    "04 / DRIVER GUIDE":"٠٤ / دليل السائق",
    "05 / DRIVER GUIDE":"٠٥ / دليل السائق",
    "STILL NEED A HAND?":"هل ما زلت بحاجة إلى مساعدة؟",
    "Have a question about your own situation?":"هل لديك سؤال يتعلق بحالتك الخاصة؟",
    "Send us a brief enquiry. We will explain the next steps and confirm the service before work begins.":"أرسل إلينا استفسارًا مختصرًا. سنوضح لك الخطوات التالية ونؤكد الخدمة قبل بدء العمل.",
    "Message us on WhatsApp ↗":"راسلنا عبر واتساب ↗",
    "Official HMRC guidance":"إرشادات HMRC الرسمية",
    "For the latest rules and dates, use HMRC's official guidance. The answers above are general information and may not cover every personal circumstance.":"للاطلاع على أحدث القواعد والمواعيد، راجع الإرشادات الرسمية لدى HMRC. الإجابات أعلاه معلومات عامة وقد لا تغطي جميع الظروف الشخصية.",
    "Who needs to send a tax return ↗":"من يجب عليه تقديم إقرار ضريبي ↗",
    "Self Assessment deadlines ↗":"المواعيد النهائية للإقرار الضريبي ↗",
    "Vehicle and travel expenses ↗":"مصروفات المركبة والتنقل ↗",
    "Business records to keep ↗":"سجلات العمل التي يجب الاحتفاظ بها ↗",
    "Payments on Account ↗":"الدفعات المقدمة على الحساب ↗",
    "Making Tax Digital: when and how ↗":"نظام الضرائب الرقمي: متى وكيف ↗",
    "MTD qualifying income ↗":"الدخل المؤهل لنظام MTD ↗",
    "General information only, not personal tax advice or a personal tax calculation. Tax treatment depends on your circumstances. Information checked against HMRC guidance on 23 December 2026.":"هذه معلومات عامة فقط وليست نصيحة ضريبية شخصية أو حسابًا ضريبيًا خاصًا بك. تعتمد المعاملة الضريبية على ظروفك. تمت مراجعة المعلومات بالرجوع إلى إرشادات HMRC بتاريخ ٢٣ ديسمبر ٢٠٢٦.",
    "Who does LM Accounts support?":"من هم الأشخاص الذين تدعمهم LM Accounts؟",
    "LM Accounts focuses on self-employed taxi drivers, private hire drivers and delivery drivers across the UK. This includes people working through Uber, Bolt, Deliveroo, Just Eat, Amazon Flex, Stuart and other platforms, as well as drivers who work independently. The important point is how you are engaged and how your income is treated for tax — not simply which app you use.":"تركّز LM Accounts على دعم سائقي سيارات الأجرة والنقل الخاص والتوصيل العاملين لحسابهم الخاص في جميع أنحاء المملكة المتحدة. ويشمل ذلك من يعملون عبر Uber وBolt وDeliveroo وJust Eat وAmazon Flex وStuart وغيرها من المنصات، وكذلك السائقين المستقلين. الأهم هو طبيعة علاقتك بالعمل وكيف تُعامل إيراداتك ضريبيًا، وليس اسم التطبيق الذي تستخدمه فقط.",
    "Why is LM Accounts focused on drivers?":"لماذا تركّز LM Accounts على السائقين؟",
    "LM Accounts is built around first-hand industry experience. The person behind the business has spent seven years working as a taxi driver, including experience with five different taxi companies, and has five years of experience working with self-employed tax returns. That background helps us understand the realities drivers face: long hours, vehicle costs, platform statements and keeping records while earning a living.":"تأسست LM Accounts اعتمادًا على خبرة مباشرة في هذا القطاع. فقد عمل مؤسسها سائق تاكسي لمدة سبع سنوات، وتعامل مع خمس شركات تاكسي مختلفة، ولديه خمس سنوات من الخبرة في الإقرارات الضريبية للعاملين لحسابهم الخاص. تساعدنا هذه الخلفية على فهم واقع السائقين، بما في ذلك ساعات العمل الطويلة وتكاليف المركبات وكشوفات المنصات والاحتفاظ بالسجلات أثناء السعي لكسب الرزق.",
    "What can LM Accounts help me with?":"ما الخدمات التي يمكن أن تساعدني LM Accounts في تقديمها؟",
    "The advertised services include Self Assessment tax-return support, help organising self-employed income and potentially allowable expenses, and Making Tax Digital (MTD) quarterly submission support where applicable. We can also explain what records you may need and help you understand the figures involved. The exact work included will be agreed with you before the service starts.":"تشمل خدماتنا المعلنة دعم إعداد وتقديم الإقرار الضريبي Self Assessment، والمساعدة في تنظيم دخل العمل الحر والمصروفات التي قد يُسمح بخصمها، ودعم تقديم التحديثات الربع سنوية لنظام الضرائب الرقمي (MTD) عند انطباقه. ويمكننا أيضًا توضيح السجلات التي قد تحتاج إليها ومساعدتك على فهم الأرقام. وسيتم الاتفاق معك على نطاق العمل المشمول قبل بدء الخدمة.",
    "I work for more than one app. Can you deal with all my income together?":"أعمل عبر أكثر من تطبيق. هل يمكنكم التعامل مع جميع إيراداتي معًا؟",
    "Do not assume the amount paid into your bank is the full figure HMRC needs: platform statements can help reconcile gross activity, fees and net payouts. Each source should be identified so income is not missed or counted twice.":"لا تفترض أن المبلغ الذي وصل إلى حسابك البنكي هو كامل الرقم الذي تحتاج HMRC إلى معرفته؛ فكشوفات المنصات تساعد على مطابقة إجمالي النشاط والرسوم وصافي المبالغ المدفوعة. ويجب تحديد كل مصدر لتجنب إغفال الدخل أو احتسابه مرتين.",
    "Yes. Drivers often work across several platforms or combine app work with private bookings. Provide the statements for each source, including bonuses, tips, adjustments and platform charges shown. Do not assume the amount paid into your bank is the full figure HMRC needs: platform statements can help reconcile gross activity, fees and net payouts. Each source should be identified so income is not missed or counted twice.":"نعم. يعمل كثير من السائقين عبر عدة منصات، أو يجمعون بين العمل عبر التطبيقات والحجوزات الخاصة. قدّم كشوفات كل مصدر، بما في ذلك المكافآت والإكراميات والتسويات ورسوم المنصة الموضحة فيها. لا تفترض أن المبلغ الذي وصل إلى حسابك البنكي هو كامل الرقم الذي تحتاج HMRC إلى معرفته؛ فكشوفات المنصات تساعد على مطابقة إجمالي النشاط والرسوم وصافي المبالغ المدفوعة. ويجب تحديد كل مصدر لتجنب إغفال الدخل أو احتسابه مرتين.",
    "What documents should I prepare for my tax return?":"ما المستندات التي ينبغي تجهيزها للإقرار الضريبي؟",
    "Useful records include annual or monthly platform earnings statements, weekly summaries, bank statements, invoices and receipts for business costs, business-mileage records where relevant, and details of cash or private work. If you also have employment income, prepare your P60 or P45 and relevant benefits information. Previous tax returns and HMRC notices can also help. You do not normally send every receipt with the return, but you must keep accurate records in case HMRC asks to see them. Self-employed records generally need to be kept for at least five years after the 31 January submission deadline for the relevant tax year.":"تشمل السجلات المفيدة كشوفات أرباح المنصات السنوية أو الشهرية، والملخصات الأسبوعية، وكشوفات الحساب البنكي، والفواتير والإيصالات الخاصة بمصاريف العمل، وسجلات أميال العمل عند الحاجة، وتفاصيل العمل النقدي أو الحجوزات الخاصة. وإذا كان لديك أيضًا دخل من وظيفة، فجهّز نموذج P60 أو P45 ومعلومات المزايا ذات الصلة. وقد تفيدك الإقرارات السابقة ورسائل HMRC أيضًا. لا تحتاج عادةً إلى إرسال كل إيصال مع الإقرار، لكن يجب الاحتفاظ بسجلات دقيقة تحسبًا لطلب HMRC الاطلاع عليها. ويجب عمومًا الاحتفاظ بسجلات العمل الحر لمدة خمس سنوات على الأقل بعد الموعد النهائي للتقديم في 31 يناير للسنة الضريبية المعنية.",
    "What expenses can a driver claim?":"ما المصروفات التي يمكن للسائق المطالبة بخصمها؟",
    "Potentially allowable costs may include the business-use proportion of vehicle insurance, fuel, repairs and servicing, vehicle tax or licence fees, breakdown cover, parking while working, platform commissions or service fees, and the business-use proportion of a mobile phone. The cost must relate to the business and be supported by sensible records. Personal spending, private journeys, fines and penalty charges are not allowable business expenses. Not every cost can be claimed in full, and vehicle costs must be treated using the appropriate method for your circumstances.":"قد تشمل المصروفات المسموح بخصمها الجزء المتعلق بالعمل من تأمين المركبة والوقود والإصلاحات والصيانة وضريبة المركبة أو رسوم الترخيص وخدمة الأعطال ومواقف السيارات أثناء العمل وعمولات المنصات أو رسوم خدماتها، وكذلك الجزء المهني من فاتورة الهاتف. يجب أن تكون التكلفة مرتبطة بالعمل ومدعومة بسجلات مناسبة. ولا تُعد النفقات الشخصية أو الرحلات الخاصة أو الغرامات والجزاءات مصروفات عمل مسموحًا بخصمها. ولا يمكن خصم كل تكلفة بالكامل، كما يجب معالجة تكاليف المركبة بالطريقة المناسبة لظروفك.",
    "Can I claim mileage, fuel, insurance and repairs for my car?":"هل يمكنني خصم الأميال والوقود والتأمين وإصلاحات سيارتي؟",
    "Vehicle costs need careful treatment. Depending on the vehicle and your circumstances, you may be able to use actual allowable running costs, apportioned for business use, or a simplified mileage method if you are eligible. You cannot claim mileage and then claim the same vehicle running costs again. Some vehicles designed for commercial use — including black cabs and hackney carriages — are excluded from simplified mileage rules. Do not assume the same method suits every taxi or private hire vehicle; check the rules before choosing.":"تحتاج تكاليف المركبة إلى معالجة دقيقة. بحسب نوع المركبة وظروفك، قد تتمكن من استخدام تكاليف التشغيل الفعلية المسموح بها مع توزيعها بحسب الاستخدام المهني، أو استخدام طريقة مبسطة لحساب الأميال إذا كنت مؤهلًا. لا يمكنك المطالبة ببدل الأميال ثم خصم تكاليف تشغيل المركبة نفسها مرة أخرى. وتُستثنى بعض المركبات المصممة للاستخدام التجاري، ومنها سيارات الأجرة السوداء وعربات Hackney، من قواعد بدل الأميال المبسط. لا تفترض أن الطريقة نفسها تناسب كل مركبات التاكسي أو النقل الخاص؛ تحقّق من القواعد قبل الاختيار.",
    "I have a PAYE job as well as driving for myself. Do I need to include both?":"لدي وظيفة بنظام PAYE إلى جانب عملي كسائق لحسابي الخاص. هل يجب إدراج الدخلين؟",
    "Usually, yes, if you need to complete a Self Assessment return. The return may need to include your employment pay and tax deducted through PAYE, alongside your self-employed income and allowable expenses. Bring your P60 or P45 and any relevant benefits information. Tax already deducted from your wages is taken into account in the overall calculation, but you could still have more tax to pay depending on your total income and circumstances.":"نعم عادةً، إذا كان عليك تقديم إقرار Self Assessment. فقد يتعين أن يتضمن الإقرار راتبك من الوظيفة والضريبة المخصومة عبر PAYE، إلى جانب دخل العمل الحر والمصروفات المسموح بخصمها. أحضر نموذج P60 أو P45 وأي معلومات ذات صلة بالمزايا. وتُؤخذ الضريبة التي خُصمت بالفعل من راتبك في الاعتبار عند الحساب الإجمالي، لكن قد تظل هناك ضريبة إضافية مستحقة بحسب مجموع دخلك وظروفك.",
    "Do I need to register for Self Assessment if I am self-employed?":"هل يجب عليّ التسجيل في Self Assessment إذا كنت أعمل لحسابي الخاص؟",
    "A sole trader will generally need to tell HMRC and register for Self Assessment if gross self-employment income is more than £1,000 in a tax year — before deducting expenses, not the profit left afterwards. Other circumstances can also mean a return is required, and HMRC can issue a notice to file. If it is your first return, the usual deadline to notify HMRC is 5 October after the end of the tax year. Do not wait until the filing deadline to check your registration.":"يحتاج التاجر الفرد عادةً إلى إبلاغ HMRC والتسجيل في Self Assessment إذا تجاوز إجمالي إيرادات العمل الحر 1,000 جنيه إسترليني خلال السنة الضريبية، وذلك قبل خصم المصروفات وليس بناءً على الربح المتبقي بعدها. وقد توجد ظروف أخرى تستلزم تقديم الإقرار، كما يمكن لـ HMRC إصدار إشعار يطلب منك تقديمه. وإذا كان هذا أول إقرار لك، فإن الموعد المعتاد لإبلاغ HMRC هو 5 أكتوبر بعد نهاية السنة الضريبية. لا تنتظر حتى موعد تقديم الإقرار للتحقق من تسجيلك.",
    "When is my Self Assessment tax return due?":"متى يحين موعد تقديم إقرار Self Assessment؟",
    "For a standard Self Assessment return, the paper filing deadline is usually 31 October after the end of the tax year. The online filing deadline and the usual deadline to pay the tax due are 31 January. For example, the online return and tax payment deadline for the 2025/26 tax year is 31 January 2027; the paper deadline is 31 October 2026. Different deadlines can apply in some situations, including where HMRC issues a notice late. Always check the date that applies to your own HMRC account.":"بالنسبة إلى الإقرار الضريبي المعتاد، يكون الموعد النهائي للتقديم الورقي عادةً 31 أكتوبر بعد نهاية السنة الضريبية. أما موعد التقديم الإلكتروني والموعد المعتاد لسداد الضريبة المستحقة فكلاهما 31 يناير. على سبيل المثال، الموعد النهائي للإقرار الإلكتروني وسداد الضريبة عن السنة الضريبية 2025/26 هو 31 يناير 2027، بينما كان الموعد الورقي 31 أكتوبر 2026. وقد تختلف المواعيد في بعض الحالات، بما في ذلك إذا أصدرت HMRC إشعارًا متأخرًا. تحقّق دائمًا من التاريخ المطبق على حسابك لدى HMRC.",
    "What are Payments on Account? Do I have to pay tax twice?":"ما المقصود بالدفعات المقدمة على الحساب؟ وهل يعني ذلك أنني أدفع الضريبة مرتين؟",
    "Payments on Account are advance payments towards a future Self Assessment bill — they are not a second charge for the same income. They are usually split into two instalments, due on 31 January and 31 July, and each is normally half of the previous year’s relevant tax bill. They generally apply where the previous year’s relevant tax due was at least £1,000 and less than 80% was collected outside Self Assessment, such as through PAYE. Your HMRC statement shows whether they apply to you.":"الدفعات المقدمة على الحساب هي مبالغ تُدفع مقدمًا مقابل فاتورة Self Assessment مستقبلية، وليست ضريبة ثانية على الدخل نفسه. وتُقسّم عادةً إلى دفعتين مستحقتين في 31 يناير و31 يوليو، وتساوي كل دفعة عادةً نصف الضريبة ذات الصلة المستحقة عن السنة السابقة. وتنطبق غالبًا إذا كانت الضريبة ذات الصلة عن السنة السابقة 1,000 جنيه إسترليني على الأقل، ولم يتم تحصيل 80% منها عبر وسائل خارج Self Assessment، مثل PAYE. يوضح كشف حسابك لدى HMRC ما إذا كانت هذه الدفعات تنطبق عليك.",
    "What if I have never filed before, or I have missed a deadline?":"ماذا أفعل إذا لم أقدّم إقرارًا من قبل أو فاتني الموعد النهائي؟",
    "Contact LM Accounts early and explain which tax year is involved, whether you have a UTR and whether HMRC has sent you any letters. We can help you understand the information needed and the next steps within the agreed service. If you are late, do not ignore it: late filing or payment penalties and interest may apply. The deadline and any penalty depend on your circumstances, so check your HMRC account or correspondence and act promptly.":"تواصل مع LM Accounts مبكرًا، واشرح السنة الضريبية المعنية، وما إذا كان لديك رقم UTR، وما إذا كانت HMRC قد أرسلت إليك أي رسائل. يمكننا مساعدتك على فهم المعلومات المطلوبة والخطوات التالية ضمن نطاق الخدمة المتفق عليه. إذا تأخرت، فلا تتجاهل الأمر؛ فقد تُفرض غرامات أو فوائد بسبب التأخر في التقديم أو السداد. يعتمد الموعد وأي غرامة على ظروفك، لذا تحقّق من حسابك أو مراسلاتك لدى HMRC وتصرف دون تأخير.",
    "When will Making Tax Digital for Income Tax apply to me?":"متى سيبدأ تطبيق نظام الضرائب الرقمي لضريبة الدخل عليّ؟",
    "The general HMRC timetable is based on qualifying income from self-employment and property, before expenses: more than £50,000 in the 2024/25 tax year means starting from 6 April 2026; more than £30,000 in 2025/26 means starting from 6 April 2027; and more than £20,000 in 2026/27 means starting from 6 April 2028. Qualifying income is gross income, not profit, and PAYE wages do not count. MTD for Income Tax generally applies to sole traders and landlords who are already within Self Assessment. Exemptions and specific deferrals can apply, so check HMRC’s current eligibility guidance for your own position.":"يعتمد الجدول العام لدى HMRC على الدخل المؤهل من العمل الحر والعقارات قبل خصم المصروفات: إذا تجاوز 50,000 جنيه إسترليني في السنة الضريبية 2024/25، يبدأ التطبيق من 6 أبريل 2026؛ وإذا تجاوز 30,000 جنيه في 2025/26، يبدأ من 6 أبريل 2027؛ وإذا تجاوز 20,000 جنيه في 2026/27، يبدأ من 6 أبريل 2028. الدخل المؤهل هو إجمالي الإيرادات وليس الربح، ولا تُحتسب رواتب PAYE ضمن هذا الحد. ينطبق نظام الضرائب الرقمي لضريبة الدخل عمومًا على التجار الأفراد وأصحاب العقارات المسجلين بالفعل ضمن نظام Self Assessment. وقد تنطبق إعفاءات أو تأجيلات محددة، لذا تحقّق من إرشادات أهلية HMRC الحالية لمعرفة وضعك.",
    "Do MTD quarterly updates mean I have to pay my tax every three months?":"هل تعني تحديثات MTD الربع سنوية أنني ملزم بدفع الضريبة كل ثلاثة أشهر؟",
    "No. A quarterly update is a summary of your digital business records sent using MTD-compatible software; it is not, by itself, a quarterly tax payment. MTD generally involves keeping digital records, sending quarterly updates and completing the year-end tax return. You still pay tax under the normal payment rules, with the annual tax return and any balancing payment usually due by 31 January after the end of the tax year. Your accounting period and HMRC notice may affect the reporting dates.":"لا. التحديث الربع سنوي هو ملخص لسجلات عملك الرقمية يُرسل باستخدام برنامج متوافق مع MTD، وليس دفعة ضريبية ربع سنوية بحد ذاته. يتضمن النظام عمومًا الاحتفاظ بسجلات رقمية وإرسال تحديثات ربع سنوية واستكمال الإقرار الضريبي في نهاية السنة. وتستمر في دفع الضريبة وفق قواعد السداد المعتادة، ويكون الإقرار السنوي وأي مبلغ ضريبي متبقٍ مستحقًا عادةً في 31 يناير بعد نهاية السنة الضريبية. وقد تؤثر فترتك المحاسبية وإشعار HMRC على تواريخ الإبلاغ.",
    "How do I get started, and is it safe to send my documents by WhatsApp?":"كيف أبدأ معكم؟ وهل من الآمن إرسال مستنداتي عبر واتساب؟",
    "Start by messaging 07763 501595 or emailing lm.accts10@gmail.com. Tell us what type of driving work you do, which tax year you need help with and whether you need Self Assessment or MTD support. We will explain what information is needed and confirm the scope and price before starting. For your security, do not send your National Insurance number, UTR, passwords, sign-in codes, bank details or tax documents through an ordinary WhatsApp message. Ask LM Accounts for the appropriate secure way to provide sensitive information.":"ابدأ بإرسال رسالة إلى 07763 501595 أو مراسلتنا عبر البريد lm.accts10@gmail.com. أخبرنا بنوع عملك في القيادة، والسنة الضريبية التي تحتاج إلى المساعدة بشأنها، وما إذا كنت تحتاج إلى دعم Self Assessment أو MTD. سنوضح المعلومات المطلوبة ونؤكد نطاق الخدمة وسعرها قبل البدء. حفاظًا على أمنك، لا ترسل رقم التأمين الوطني أو رقم UTR أو كلمات المرور أو رموز تسجيل الدخول أو البيانات البنكية أو المستندات الضريبية عبر رسالة واتساب عادية. اطلب من LM Accounts توضيح الطريقة الآمنة المناسبة لتزويدنا بالمعلومات الحساسة.",

  };

  const originals = new WeakMap();
  const AR_LOCALE = 'ar-EG-u-ca-gregory-nu-arab';

  const ukFlag = `<svg class="language-flag" viewBox="0 0 60 40" role="img" aria-label="United Kingdom flag"><rect width="60" height="40" fill="#012169"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="9"/><path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" stroke-width="4"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="14"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="8"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="2"/><rect width="60" height="40" fill="none" stroke="#d7dce1" stroke-width="1"/></svg>`;
  // Arabic has no single universal flag. The Saudi flag is used as the representative Arabic-language flag; AR is the language code shown to visitors.
  const arFlag = `<svg class="language-flag" viewBox="0 0 60 40" role="img" aria-label="Arabic language, represented by the Saudi flag"><rect width="60" height="40" rx="2" fill="#006C35"/><text x="30" y="17" text-anchor="middle" font-size="5.2" font-family="Tahoma,Arial,sans-serif" fill="#fff">لا إله إلا الله محمد</text><text x="30" y="23" text-anchor="middle" font-size="5.2" font-family="Tahoma,Arial,sans-serif" fill="#fff">رسول الله</text><path d="M14 29h31l-3 2H14z" fill="#fff"/><path d="M14 28l-3 2 3 1" fill="none" stroke="#fff" stroke-width="1.4"/></svg>`;

  function translateAttributes(arabic) {
    document.querySelectorAll('[data-en-placeholder][data-ar-placeholder]').forEach(el => {
      el.setAttribute('placeholder', arabic ? el.dataset.arPlaceholder : el.dataset.enPlaceholder);
    });
    document.querySelectorAll('[aria-label]:not([data-language-toggle])').forEach(el => {
      if (!el.dataset.enAriaLabel) el.dataset.enAriaLabel = el.getAttribute('aria-label');
      const original = el.dataset.enAriaLabel;
      if (arabic) {
        const labels = {
          'Current UK date and live time':'تاريخ ووقت المملكة المتحدة الحاليان',
          'Live UK Self Assessment and Making Tax Digital deadlines':'المواعيد الضريبية في المملكة المتحدة للإقرار الضريبي ونظام الضرائب الرقمي',
          'Self Assessment return deadlines':'مواعيد الإقرار الضريبي',
          'MTD quarterly update deadlines':'مواعيد التحديثات الربع سنوية لنظام الضرائب الرقمي',
          'Supported driver platforms':'منصات السائقين التي نعمل معها',
          'Follow LM Accounts on social media':'تابع LM Accounts على وسائل التواصل الاجتماعي',
          '5 out of 5 stars':'٥ نجوم من أصل ٥',
          'Message LM Accounts on WhatsApp at 07763 501595':'راسل LM Accounts عبر واتساب على الرقم 07763 501595',
          'Search all FAQ questions':'ابحث في جميع الأسئلة الشائعة',
          'Filter frequently asked questions by topic':'تصفية الأسئلة الشائعة حسب الموضوع'
        };
        if (labels[original]) el.setAttribute('aria-label', labels[original]);
      } else el.setAttribute('aria-label', original);
    });
  }

  function applyLanguage(lang) {
    const arabic = lang === 'ar';
    document.documentElement.lang = arabic ? 'ar' : 'en-GB';
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';

    // Update direct package enquiries so WhatsApp opens with a message in the visitor's selected language.
    document.querySelectorAll('[data-wa-message-en][data-wa-message-ar]').forEach(link => {
      const message = arabic ? link.dataset.waMessageAr : link.dataset.waMessageEn;
      const whatsappUrl = new URL('https://wa.me/447763501595');
      whatsappUrl.searchParams.set('text', message);
      link.href = whatsappUrl.toString();
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      const key = original.trim();
      if (!key) return;
      if (arabic && Object.prototype.hasOwnProperty.call(translations, key)) {
        const leading = original.match(/^\s*/)[0], trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translations[key] + trailing;
      } else if (!arabic) {
        node.nodeValue = original;
      }
    });

    document.title = document.title.includes('Client Forms') || location.pathname.endsWith('forms.html')
      ? (arabic ? 'نماذج العملاء | LM Accounts' : 'Client Forms | LM Accounts')
      : (arabic ? 'LM Accounts | نجعل الضرائب بسيطة' : 'LM Accounts | Making Tax Simple');

    document.querySelectorAll('img[alt]').forEach(img => {
      if (!img.dataset.enAlt) img.dataset.enAlt = img.alt;
      if (!arabic) img.alt = img.dataset.enAlt;
      else if (img.dataset.enAlt.includes('LM Accounts')) img.alt = 'LM Accounts logo';
      else if (img.dataset.enAlt.includes('founder')) img.alt = 'مؤسس LM Accounts يراجع مستندات العملاء في مكتبه';
    });

    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      const compact = window.matchMedia && window.matchMedia('(max-width: 800px)').matches;
      if (arabic) {
        button.innerHTML = compact
          ? `<span class="language-toggle-label language-sr-only">تغيير اللغة</span><span class="language-toggle-target">${ukFlag}<b lang="en">EN</b></span>`
          : `<span class="language-toggle-label">تغيير اللغة</span><span class="language-toggle-target">${ukFlag}<b lang="en">EN · English</b></span>`;
        button.setAttribute('aria-label', 'تغيير لغة الموقع إلى الإنجليزية');
        button.title = 'Switch website to English';
      } else {
        button.innerHTML = compact
          ? `<span class="language-toggle-label language-sr-only">Change language</span><span class="language-toggle-target">${arFlag}<b lang="ar">AR</b></span>`
          : `<span class="language-toggle-label">Change language</span><span class="language-toggle-target">${arFlag}<b lang="ar">AR · العربية</b></span>`;
        button.setAttribute('aria-label', 'Change website language to Arabic');
        button.title = 'تغيير لغة الموقع إلى العربية';
      }
    });
    translateAttributes(arabic);
    try { localStorage.setItem('lm-accounts-language', lang); } catch (_) { /* Local storage may be disabled. */ }
    window.dispatchEvent(new CustomEvent('lmaccounts:languagechange', {detail:{language:lang}}));
  }

  function init() {
    const nav = document.querySelector('.nav');
    const header = document.querySelector('.site-header');
    let button = document.querySelector('[data-language-toggle]');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'language-toggle';
      button.dataset.languageToggle = 'true';
      button.addEventListener('click', () => {
        applyLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
        if (nav) nav.classList.remove('open');
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Open navigation');
          menuToggle.textContent = '☰';
        }
        const backdrop = document.querySelector('.nav-backdrop');
        if (backdrop) backdrop.hidden = true;
        document.body.classList.remove('navigation-open');
      });
    }
    // Keep the switch as a direct header child, outside the collapsible mobile navigation.
    if (header && nav && button.parentElement !== header) header.insertBefore(button, nav);
    let saved = 'en';
    try { saved = localStorage.getItem('lm-accounts-language') === 'ar' ? 'ar' : 'en'; } catch (_) { /* Default to English. */ }
    applyLanguage(saved);
    window.addEventListener('resize', () => applyLanguage(document.documentElement.lang === 'ar' ? 'ar' : 'en'), {passive:true});
    window.LMAccountsLanguage = {applyLanguage};
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
