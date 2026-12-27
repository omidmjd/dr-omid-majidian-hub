/* ============================================================
   Dr. Omid Majidian — Urology Education Hub
   Bilingual content data (Persian / English)
   ============================================================ */

window.URO_CATEGORIES = [
  {
    id: 'prostate',
    icon: 'prostate',
    name: { fa: 'سلامت پروستات', en: 'Prostate health' },
    desc: { fa: 'بزرگی خوش‌خیم، پروستاتیت و غربالگری سرطان پروستات', en: 'BPH, prostatitis and prostate cancer screening' }
  },
  {
    id: 'stones',
    icon: 'stones',
    name: { fa: 'سنگ کلیه و مجاری ادراری', en: 'Kidney stones' },
    desc: { fa: 'علت تشکیل، درمان کم‌تهاجمی و پیشگیری از سنگ', en: 'Causes, minimally invasive treatment and prevention' }
  },
  {
    id: 'cancers',
    icon: 'cancers',
    name: { fa: 'سرطان‌های اورولوژی', en: 'Urologic cancers' },
    desc: { fa: 'پروستات، کلیه، مثانه و بیضه؛ تشخیص زودهنگام', en: 'Prostate, kidney, bladder and testicular cancer' }
  },
  {
    id: 'infections',
    icon: 'infections',
    name: { fa: 'عفونت‌های ادراری', en: 'Urinary infections' },
    desc: { fa: 'علائم، درمان آنتی‌بیوتیکی منطقی و پیشگیری', en: 'Symptoms, sensible antibiotic use and prevention' }
  },
  {
    id: 'mens-health',
    icon: 'mens',
    name: { fa: 'سلامت مردان و باروری', en: "Men's health & fertility" },
    desc: { fa: 'واریکوسل، ناباروری و سلامت جنسی', en: 'Varicocele, infertility and sexual health' }
  },
  {
    id: 'surgery',
    icon: 'surgery',
    name: { fa: 'جراحی و دوره نقاهت', en: 'Surgery & recovery' },
    desc: { fa: 'آمادگی قبل از عمل، مراقبت بعد از جراحی و استنت', en: 'Before surgery, aftercare and ureteral stents' }
  },
  {
    id: 'pediatric',
    icon: 'pediatric',
    name: { fa: 'اورولوژی کودکان', en: 'Pediatric urology' },
    desc: { fa: 'مسائل شایع کلیه و مجاری ادراری در کودکان', en: 'Common kidney and urinary questions in children' }
  },
  {
    id: 'symptoms',
    icon: 'symptoms',
    name: { fa: 'علائم و هشدارها', en: 'Symptoms & warning signs' },
    desc: { fa: 'خون در ادرار، درد و نشانه‌هایی که نباید نادیده گرفت', en: 'Blood in urine, pain and signs not to ignore' }
  }
];

window.URO_ARTICLES = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'bph-enlarged-prostate',
    category: 'prostate',
    featured: true,
    read: 6,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'بزرگی خوش‌خیم پروستات (BPH): علائم، تشخیص و درمان',
      en: 'Benign Prostatic Enlargement (BPH): Symptoms, Diagnosis and Treatment'
    },
    excerpt: {
      fa: 'پروستات بزرگ‌شده همیشه سرطان نیست. با علائم شایع، روش‌های تشخیص و گزینه‌های درمانی از تغییر سبک زندگی تا جراحی‌های کم‌تهاجمی آشنا شوید.',
      en: 'An enlarged prostate is not always cancer. Learn the common symptoms, how BPH is diagnosed and treatment options from lifestyle changes to minimally invasive surgery.'
    },
    takeaways: {
      fa: [
        'BPH یک بیماری خوش‌خیم است، اما علائم آن می‌تواند شبیه سرطان پروستات باشد و باید بررسی شود.',
        'علائم شایع: ضعیف شدن جریان ادرار، تکرر و سوزش، شب‌ادراری و احساس تخلیه ناقص مثانه.',
        'درمان از تغییر سبک زندگی و دارو شروع می‌شود و در موارد مقاوم، جراحی‌های کم‌تهاجمی مانند TURP، TULP/لیزر یا برداشتن بافت انجام می‌شود.'
      ],
      en: [
        'BPH is benign, but its symptoms can overlap with prostate cancer, so they deserve proper evaluation.',
        'Common symptoms: weak stream, frequency, urgency, nocturia and incomplete bladder emptying.',
        'Treatment starts with lifestyle changes and medication; when needed, minimally invasive options include TURP, laser enucleation (TULP/HoLEP) and other tissue-removal techniques.'
      ]
    },
    body: {
      fa: `
        <p>پروستات غده‌ای کوچک در پایین مثانه است که مایع پروستات را می‌سازد. با افزایش سن، این غده می‌تواند بزرگ شود و مجرای ادرار را تحت فشار قرار دهد؛ به این وضعیت <strong>بزرگی خوش‌خیم پروستات</strong> یا BPH می‌گویند. BPH بسیار شایع است و سرطانی نیست، اما می‌تواند کیفیت زندگی را به‌طور محسوسی کاهش دهد.</p>

        <h2>علائم شایع BPH چیست؟</h2>
        <p>علائم معمولاً به‌تدریج و طی سال‌ها ایجاد می‌شوند:</p>
        <ul>
          <li>ضعیف شدن یا قطع‌ووصل شدن جریان ادرار</li>
          <li>تکرر ادرار و فوریت (احساس نیاز ناگهانی به دفع)</li>
          <li>بیدار شدن مکرر از خواب برای ادرار کردن (شب‌ادراری)</li>
          <li>مکث در شروع ادرار و نیاز به زور زدن</li>
          <li>احساس ناقص بودن تخلیه مثانه و چکیدن ادرار پس از آن</li>
        </ul>
        <p>شدت علائم با اندازه پروستات همیشه هماهنگ نیست؛ پروستات کوچک‌تر ممکن است علائم آزاردهنده‌تری ایجاد کند.</p>

        <h2>چه زمانی باید به پزشک مراجعه کرد؟</h2>
        <p>اگر علائم باعث اختلال در خواب یا کار روزانه شده‌اند، یا هر یک از موارد زیر را دارید، ارزیابی اورولوژی توصیه می‌شود:</p>
        <ul>
          <li>خون در ادرار</li>
          <li>درد یا سوزش هنگام ادرار</li>
          <li>تب و لرز همراه با علائم ادراری (احتمال عفونت)</li>
          <li>عدم توانایی در ادرار کردن (احتباس ادراری) — نیاز به مراجعه فوری</li>
          <li>سابقه خانوادگی سرطان پروستات یا بالا بودن PSA</li>
        </ul>

        <h2>تشخیص BPH</h2>
        <p>پزشک ابتدا شرح‌حال و معاینه بالینی انجام می‌دهد. ارزیابی‌های رایج عبارت‌اند از:</p>
        <ul>
          <li><strong>پرسشنامه علائم و معاینه</strong> شامل بررسی پروستات</li>
          <li><strong>آنالیز ادرار</strong> برای رد عفونت یا خون</li>
          <li><strong>آزمایش PSA</strong> برای بررسی سرطان پروستات (با تفسیر پزشک)</li>
          <li><strong>سونوگرافی و اندازه‌گیری ادرار باقی‌مانده</strong> پس از دفع</li>
          <li><strong>اوروفلومتری</strong> برای سنجش سرعت جریان ادرار در موارد منتخب</li>
        </ul>

        <h2>گزینه‌های درمان</h2>
        <p><strong>۱) تغییر سبک زندگی:</strong> کاهش مصرف مایعات پیش از خواب، محدود کردن کافئین و الکل، کاهش وزن و درمان یبوست می‌تواند علائم را کاهش دهد.</p>
        <p><strong>۲) داروها:</strong> برای بسیاری از بیماران مؤثرند. آلفا‌بلاکرها (مانند تامسولوسین) علائم را نسبتاً سریع بهبود می‌دهند و مهارکننده‌های 5-آلفا‌ردوکتاز (مانند فیناستراید) با گذشت زمان حجم پروستات را کاهش می‌دهند. دارو فقط با تجویز پزشک مصرف شود.</p>
        <p><strong>۳) جراحی و روش‌های کم‌تهاجمی:</strong> اگر دارو کافی نباشد، فرد دچار احتباس ادراری یا سنگ مثانه شود، یا نارسایی کلیه ایجاد شود، جراحی گزینه اصلی است:</p>
        <ul>
          <li><strong>TURP:</strong> برداشتن بافت پروستات از طریق مجرا (روش استاندارد)</li>
          <li><strong>TULP / HoLEP:</strong> برداشتن بافت با لیزر، مناسب برای پروستات‌های بزرگ‌تر</li>
          <li><strong>روش‌های کم‌تهاجمی‌تر:</strong> مانند بخار آب، بستن شریان‌های پروستات یا گزینه‌های مبتنی بر انرژی که برای بیماران منتخب مطرح می‌شوند</li>
        </ul>
        <p>انتخاب روش به اندازه پروستات، وضعیت کلی سلامتی، خواسته بیمار و تجربه جراح بستگی دارد.</p>

        <div class="note"><strong>نکته مهم:</strong> BPH سرطان نیست، اما علائم آن می‌تواند با سرطان پروستات هم‌پوشانی داشته باشد. اگر علائم دارید یا در مورد پروستات خود نگران هستید، بدون ترس با پزشک درباره‌اش صحبت کنید.</div>
      `,
      en: `
        <p>The prostate is a small gland below the bladder that produces seminal fluid. With age it can enlarge and press on the urethra — a very common condition called <strong>benign prostatic enlargement (BPH)</strong>. BPH is not cancer, but it can significantly affect quality of life.</p>

        <h2>Common symptoms of BPH</h2>
        <p>Symptoms usually develop gradually over years:</p>
        <ul>
          <li>Weak, slow or intermittent urine stream</li>
          <li>Frequency and urgency</li>
          <li>Waking repeatedly at night to urinate (nocturia)</li>
          <li>Hesitancy and straining before urination starts</li>
          <li>A feeling that the bladder is not fully emptied, and dribbling afterwards</li>
        </ul>
        <p>The severity of symptoms does not always match prostate size; a smaller prostate can cause bothersome symptoms while a larger one may cause none.</p>

        <h2>When to see a doctor</h2>
        <p>See a urologist if symptoms disturb your sleep or daily life, or if you have any of the following:</p>
        <ul>
          <li>Blood in the urine</li>
          <li>Pain or burning when urinating</li>
          <li>Fever and chills with urinary symptoms (possible infection)</li>
          <li>Inability to pass urine at all (urinary retention) — this is an emergency</li>
          <li>Family history of prostate cancer or a high PSA</li>
        </ul>

        <h2>How BPH is diagnosed</h2>
        <p>Evaluation usually starts with your history and a physical exam. Common tests include:</p>
        <ul>
          <li><strong>Symptom score and prostate examination</strong></li>
          <li><strong>Urine analysis</strong> to rule out infection or blood</li>
          <li><strong>PSA test</strong> to assess prostate cancer risk, interpreted by your doctor</li>
          <li><strong>Ultrasound and post-void residual measurement</strong> to see how well the bladder empties</li>
          <li><strong>Uroflowmetry</strong> to measure urine flow rate in selected patients</li>
        </ul>

        <h2>Treatment options</h2>
        <p><strong>1) Lifestyle measures:</strong> reducing fluids before bed, limiting caffeine and alcohol, weight loss and treating constipation can ease symptoms.</p>
        <p><strong>2) Medication:</strong> helpful for many men. Alpha-blockers (such as tamsulosin) relax the bladder neck and prostate for relatively quick relief, while 5-alpha-reductase inhibitors (such as finasteride) gradually shrink the prostate. These should only be taken when prescribed.</p>
        <p><strong>3) Surgery and minimally invasive procedures:</strong> when medicines are not enough, or when there is urinary retention, bladder stones or kidney damage:</p>
        <ul>
          <li><strong>TURP:</strong> removing prostate tissue through the urethra (the classic standard)</li>
          <li><strong>TULP / HoLEP:</strong> laser enucleation of the prostate, useful for larger glands</li>
          <li><strong>Other minimally invasive options:</strong> such as water vapor therapy, prostate artery embolization or energy-based treatments for selected patients</li>
        </ul>
        <p>The best choice depends on prostate size, your overall health, your preferences and the surgeon's experience.</p>

        <div class="note"><strong>Key point:</strong> BPH is not cancer, but its symptoms can overlap with prostate cancer. If you have urinary symptoms or concerns about your prostate, talk to your doctor — there is no need to wait in silence.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا بزرگی پروستات به سرطان تبدیل می‌شود؟', a: 'خیر. BPH یک فرآیند خوش‌خیم است و به سرطان تبدیل نمی‌شود، اما ممکن است هم‌زمان با سرطان پروستات وجود داشته باشد؛ به همین دلیل بررسی پزشک و در صورت لزوم آزمایش PSA اهمیت دارد.' },
        { q: 'آیا داروها برای همیشه باید مصرف شوند؟', a: 'اغلب بله، مگر اینکه جراحی یا تغییر شرایط بالینی رخ دهد. درباره مدت درمان و عوارض با پزشک خود صحبت کنید و هرگز خودسرانه دارو را قطع نکنید.' },
        { q: 'جراحی TULP/TURP چه مدت طول می‌کشد و عوارض آن چیست؟', a: 'این جراحی‌ها معمولاً کوتاه هستند، اما مدت و عوارض (مانند خون‌ریزی، عفونت، تنگی مجرا یا اختلال انزال) به روش، اندازه پروستات و وضعیت بیمار بستگی دارد و پزشک قبل از عمل توضیح می‌دهد.' }
      ],
      en: [
        { q: 'Does an enlarged prostate turn into cancer?', a: 'No. BPH is benign and does not transform into cancer, though both can coexist. That is why medical evaluation — and a PSA test when appropriate — matters.' },
        { q: 'Do I have to take medication forever?', a: 'Often yes, unless surgery or a change in your condition makes it unnecessary. Discuss duration and side effects with your doctor, and never stop treatment on your own.' },
        { q: 'What should I expect after TURP or laser surgery?', a: 'Hospital stay is usually short, but recovery time and risks (bleeding, infection, stricture or ejaculatory changes) depend on the technique, prostate size and your health. Your surgeon will explain what to expect before the procedure.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'kidney-stones',
    category: 'stones',
    featured: true,
    read: 6,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'سنگ کلیه: علت، علائم، درمان و پیشگیری',
      en: 'Kidney Stones: Causes, Symptoms, Treatment and Prevention'
    },
    excerpt: {
      fa: 'سنگ کلیه یکی از شایع‌ترین بیماری‌های اورولوژی است. با علائم هشدار، روش‌های درمان کم‌تهاجمی و راهکارهای اثبات‌شده پیشگیری آشنا شوید.',
      en: 'Kidney stones are among the most common urologic conditions. Learn the warning signs, minimally invasive treatments and proven prevention strategies.'
    },
    takeaways: {
      fa: [
        'درد شدید و موج‌دار پهلو و پشت، تهوع و خون در ادرار از علائم شایع سنگ حالب هستند.',
        'بیشتر سنگ‌های کوچک خودبه‌خود یا با دارو دفع می‌شوند؛ سنگ‌های بزرگ‌تر با ESWL، اورتروسکوپی یا PCNL درمان می‌شوند.',
        'نوشیدن آب کافی، کاهش نمک و پروتئین حیوانی و بررسی متابولیک در سنگ‌های مکرر، کلید پیشگیری است.'
      ],
      en: [
        'Severe, wave-like flank pain, nausea and blood in the urine are classic signs of a ureteral stone.',
        'Most small stones pass with fluids and medication; larger stones are treated with ESWL, ureteroscopy or PCNL.',
        'Drinking enough water, reducing salt and animal protein, and a metabolic work-up for recurrent stones are key to prevention.'
      ]
    },
    body: {
      fa: `
        <p>سنگ کلیه رسوبات سختی از مواد معدنی و نمک‌هاست که در کلیه تشکیل می‌شود. وقتی سنگ از کلیه به حالب (لوله بین کلیه و مثانه) منتقل می‌شود، می‌تواند درد شدید ایجاد کند. سنگ‌ها شایع‌اند و در صورت مدیریت درست، بیشتر افراد بهبود کامل پیدا می‌کنند.</p>

        <h2>چرا سنگ تشکیل می‌شود؟</h2>
        <p>شایع‌ترین علت، <strong>کم‌آبی مزمن</strong> است. عوامل دیگر عبارت‌اند از:</p>
        <ul>
          <li>رژیم غذایی پرنمک و پرپروتئین حیوانی</li>
          <li>سابقه خانوادگی سنگ کلیه</li>
          <li>چاقی، دیابت و سندرم متابولیک</li>
          <li>عفونت‌های مکرر ادراری و برخی اختلالات متابولیک (مانند پرکاری پاراتیروئید)</li>
          <li>مصرف کم مایعات در آب‌وهوای گرم</li>
        </ul>

        <h2>علائم سنگ کلیه</h2>
        <ul>
          <li>درد شدید و موج‌دار در پهلو، پشت یا زیر دنده‌ها که به کشاله ران منتقل می‌شود</li>
          <li>تهوع و استفراغ همراه با درد</li>
          <li>خون در ادرار (قرمز، صورتی یا قهوه‌ای)</li>
          <li>تکرر یا سوزش ادرار، به‌ویژه وقتی سنگ به مثانه نزدیک شده است</li>
          <li>تب و لرز (نشانه عفونت همراه با انسداد — نیاز به مراجعه فوری)</li>
        </ul>

        <h2>تشخیص</h2>
        <p>پزشک با شرح‌حال و معاینه شروع می‌کند. <strong>سی‌تی‌اسکن بدون کنتراست</strong> یا <strong>سونوگرافی</strong> محل و اندازه سنگ را نشان می‌دهد. آزمایش ادرار و عملکرد کلیه نیز درخواست می‌شود.</p>

        <h2>درمان</h2>
        <p><strong>سنگ‌های کوچک (معمولاً زیر ۵ میلی‌متر):</strong> اغلب خودبه‌خود دفع می‌شوند. نوشیدن آب کافی، مسکن‌های تجویزی و در موارد منتخب داروهای کمک‌کننده به دفع (مانند تامسولوسین) کمک‌کننده‌اند.</p>
        <p><strong>سنگ‌های بزرگ‌تر یا مقاوم به دفع:</strong></p>
        <ul>
          <li><strong>سنگ‌شکنی با امواج شوکی (ESWL):</strong> شکستن سنگ از بیرون بدن</li>
          <li><strong>اورتروسکوپی / RIRS:</strong> ورود دوربین از مجرا و خرد کردن سنگ با لیزر — بدون برش پوستی</li>
          <li><strong>PCNL:</strong> برداشت سنگ‌های بزرگ کلیه از طریق سوراخ کوچک پوست</li>
          <li><strong>استنت حالب:</strong> در برخی موارد پس از جراحی برای تخلیه ادرار موقتاً گذاشته می‌شود</li>
        </ul>
        <p>انتخاب روش به اندازه و محل سنگ، آناتومی، عفونت و ترجیح بیمار بستگی دارد.</p>

        <h2>پیشگیری</h2>
        <ul>
          <li><strong>آب کافی:</strong> هدف رایج، رساندن حجم ادرار روزانه به حدود ۲ تا ۲.۵ لیتر است (مگر منع پزشکی)</li>
          <li><strong>کاهش نمک:</strong> کمتر از حدود ۵ گرم نمک در روز</li>
          <li><strong>اعتدال در پروتئین حیوانی و اگزالات:</strong> مصرف متعادل گوشت، اسفناج، آجیل و چای پررنگ</li>
          <li><strong>میوه و سبزیجات:</strong> افزایش سیترات ادرار از تشکیل سنگ جلوگیری می‌کند</li>
          <li><strong>ارزیابی متابولیک:</strong> در سنگ‌های مکرر یا کودکان، آزمایش ادرار ۲۴ ساعته و بررسی خون</li>
        </ul>

        <div class="note"><strong>فوریت:</strong> اگر درد شدید کنترل‌نشده، تب و لرز، استفراغ مقاوم یا عدم دفع ادرار دارید، فوراً به اورژانس مراجعه کنید.</div>
      `,
      en: `
        <p>Kidney stones are hard deposits of minerals and salts that form inside the kidneys. When a stone moves into the ureter — the tube carrying urine from the kidney to the bladder — it can cause severe pain. Stones are common, and with appropriate care most people recover completely.</p>

        <h2>Why do stones form?</h2>
        <p>The most common driver is <strong>chronic dehydration</strong>. Other contributors include:</p>
        <ul>
          <li>A diet high in salt and animal protein</li>
          <li>Family history of kidney stones</li>
          <li>Obesity, diabetes and metabolic syndrome</li>
          <li>Recurrent urinary infections and certain metabolic disorders (such as hyperparathyroidism)</li>
          <li>Low fluid intake, especially in hot climates</li>
        </ul>

        <h2>Symptoms of kidney stones</h2>
        <ul>
          <li>Severe, wave-like pain in the flank, back or below the ribs that may spread to the groin</li>
          <li>Nausea and vomiting with the pain</li>
          <li>Blood in the urine (red, pink or brown)</li>
          <li>Frequency or burning, especially when a stone nears the bladder</li>
          <li>Fever and chills — a sign of infection with obstruction, needing urgent care</li>
        </ul>

        <h2>Diagnosis</h2>
        <p>Assessment begins with your history and examination. <strong>Non-contrast CT</strong> or <strong>ultrasound</strong> locates the stone and measures its size. Urine tests and kidney function tests are usually added.</p>

        <h2>Treatment</h2>
        <p><strong>Small stones (usually under 5 mm):</strong> most pass on their own. Good fluid intake, prescribed pain relief and — in selected cases — medical expulsive therapy (such as tamsulosin) help.</p>
        <p><strong>Larger or non-passing stones:</strong></p>
        <ul>
          <li><strong>Shock wave lithotripsy (ESWL):</strong> breaking the stone with sound waves from outside the body</li>
          <li><strong>Ureteroscopy / RIRS:</strong> a camera is passed through the urethra and the stone is fragmented with laser — no skin incision</li>
          <li><strong>PCNL:</strong> removing large kidney stones through a tiny keyhole incision in the back</li>
          <li><strong>Ureteral stent:</strong> sometimes placed temporarily after surgery to keep urine flowing</li>
        </ul>
        <p>The right option depends on the stone's size and position, your anatomy, any infection and your preferences.</p>

        <h2>Prevention</h2>
        <ul>
          <li><strong>Drink enough water:</strong> a common goal is about 2–2.5 litres of urine output daily, unless restricted for medical reasons</li>
          <li><strong>Cut down on salt:</strong> aim for less than about 5 grams per day</li>
          <li><strong>Moderate animal protein and oxalates:</strong> balanced intake of meat, spinach, nuts and strong tea</li>
          <li><strong>Fruit and vegetables:</strong> increasing urinary citrate helps prevent stones</li>
          <li><strong>Metabolic evaluation:</strong> for recurrent stones or children, a 24-hour urine collection and blood tests</li>
        </ul>

        <div class="note"><strong>Seek urgent care</strong> if you have severe uncontrolled pain, fever and chills, persistent vomiting or cannot pass urine.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا سنگ کلیه همیشه درد دارد؟', a: 'خیر. سنگ‌های ساکن در کلیه می‌توانند بدون درد باشند و تصادفی در سونوگرافی دیده شوند؛ درد معمولاً وقتی شروع می‌شود که سنگ حرکت کند یا مسیر ادرار را مسدود کند.' },
        { q: 'آیا آب‌لیمو یا سرکه برای دفع سنگ مفید است؟', a: 'مایعات کافی مهم‌ترین توصیه است و نوشیدنی‌های حاوی سیترات مانند آب‌لیموی رقیق در برخی بیماران کمک‌کننده‌اند، اما جایگزین دارو یا درمان پزشکی نیستند. برنامه پیشگیری باید بر اساس نوع سنگ و آزمایش‌ها باشد.' },
        { q: 'بعد از درمان سنگ، امکان بازگشت وجود دارد؟', a: 'بله، بدون اصلاح سبک زندگی و علل زمینه‌ای، احتمال عود وجود دارد. پیگیری با پزشک و رعایت توصیه‌های پیشگیری نقش مهمی در کاهش عود دارد.' }
      ],
      en: [
        { q: 'Do kidney stones always hurt?', a: 'No. Stones sitting quietly in the kidney can cause no pain and may be found incidentally on ultrasound. Pain typically starts when a stone moves or blocks urine flow.' },
        { q: 'Can lemon water help pass stones?', a: 'Staying well hydrated is the most important step, and citrate-containing drinks such as diluted lemon water may help some patients. They do not replace medication or medical treatment, and prevention should be tailored to your stone type and test results.' },
        { q: 'Can stones come back after treatment?', a: 'Yes — without addressing diet and underlying causes, recurrence is possible. Follow-up with your urologist and sticking to prevention advice significantly lowers that risk.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: 'hematuria-blood-in-urine',
    category: 'symptoms',
    featured: true,
    read: 5,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'خون در ادرار (هماچوری): علت‌ها و بررسی‌های لازم',
      en: 'Blood in Urine (Hematuria): Causes and What to Expect'
    },
    excerpt: {
      fa: 'دیدن خون در ادرار همیشه نشانه سرطان نیست، اما هر مورد باید بررسی شود. با علل شایع، علائم هشدار و آزمایش‌های تشخیصی آشنا شوید.',
      en: 'Blood in the urine is not always cancer, but every case deserves evaluation. Learn the common causes, warning signs and diagnostic tests.'
    },
    takeaways: {
      fa: [
        'هماچوری می‌تواند قابل مشاهده (قرمز یا قهوه‌ای) یا میکروسکوپی باشد.',
        'شایع‌ترین علل شامل عفونت ادراری، سنگ کلیه و بزرگی پروستات است، اما تومورهای دستگاه ادراری نیز باید رد شوند.',
        'ارزیابی معمولاً شامل آنالیز ادرار، سونوگرافی، سی‌تی‌اسکن و در موارد لازم سیستوسکوپی است.'
      ],
      en: [
        'Hematuria can be visible (pink, red or brown) or microscopic.',
        'Common causes include urinary infection, stones and enlarged prostate, but urinary tract tumours must also be ruled out.',
        'Evaluation usually includes urine analysis, ultrasound, CT scanning and — when indicated — cystoscopy.'
      ]
    },
    body: {
      fa: `
        <p><strong>هماچوری</strong> یعنی وجود خون در ادرار. این خون ممکن است با چشم دیده شود (ادرار صورتی، قرمز یا قهوه‌ای) یا فقط در آزمایش ادرار (میکروسکوپی) شناسایی شود. هر دو نوع باید توسط پزشک بررسی شوند.</p>

        <h2>علل شایع</h2>
        <ul>
          <li><strong>عفونت ادراری:</strong> معمولاً همراه با سوزش، تکرر و گاهی تب</li>
          <li><strong>سنگ کلیه یا حالب:</strong> اغلب همراه با درد پهلو</li>
          <li><strong>بزرگی پروستات:</strong> در مردان مسن‌تر</li>
          <li><strong>فعالیت ورزشی شدید:</strong> گاهی بعد از ورزش سنگین</li>
          <li><strong>داروها:</strong> مانند رقیق‌کننده‌های خون (وارفارین، آسپرین) — هرچند این داروها معمولاً خون‌ریزی را آشکار می‌کنند و نباید علت را به آن‌ها نسبت داد</li>
        </ul>
        <p><strong>علل جدی‌تر</strong> که باید بررسی شوند شامل تومورهای مثانه، کلیه و پروستات، آسیب‌های مجاری ادراری و برخی بیماری‌های کلیوی هستند.</p>

        <h2>علائمی که باید جدی گرفت</h2>
        <ul>
          <li>خون در ادرار بدون درد — به‌ویژه در افراد بالای ۴۰ تا ۵۰ سال یا افراد سیگاری</li>
          <li>لخته خون یا ادرار کاملاً قرمز</li>
          <li>خون همراه با درد پهلو، تب یا کاهش وزن بی‌دلیل</li>
          <li>تکرار خون‌ریزی حتی اگر خودبه‌خود قطع شده باشد</li>
        </ul>

        <h2>ارزیابی و تشخیص</h2>
        <p>بررسی هماچوری بسته به سن، جنسیت و شرایط بیمار متفاوت است، اما معمولاً شامل:</p>
        <ul>
          <li><strong>آنالیز ادرار و کشت</strong> برای عفونت</li>
          <li><strong>آزمایش خون</strong> از جمله بررسی عملکرد کلیه</li>
          <li><strong>سونوگرافی کلیه و مثانه</strong></li>
          <li><strong>سی‌تی‌اسکن اوروگرافی</strong> برای بررسی کلیه‌ها و حالب‌ها در افراد پرخطر</li>
          <li><strong>سیستوسکوپی</strong> (بررسی داخل مثانه با دوربین) برای بررسی مخاط مثانه</li>
        </ul>
        <p>در بسیاری از موارد، بررسی‌ها علت خوش‌خیمی پیدا می‌کنند؛ اما انجام کامل بررسی‌ها در صورت صلاحدید پزشک اهمیت زیادی دارد.</p>

        <div class="note"><strong>مهم:</strong> خون در ادرار را حتی اگر یک بار باشد و خودبه‌خود قطع شود، نادیده نگیرید. مراجعه به اورولوژیست می‌تواند علت را روشن کند و خیال شما را راحت کند.</div>
      `,
      en: `
        <p><strong>Hematuria</strong> means blood in the urine. It may be visible (pink, red or brown urine) or only found on a urine test (microscopic). Both types should be evaluated by a doctor.</p>

        <h2>Common causes</h2>
        <ul>
          <li><strong>Urinary tract infection:</strong> often with burning, frequency and sometimes fever</li>
          <li><strong>Kidney or ureteral stones:</strong> often with flank pain</li>
          <li><strong>Enlarged prostate:</strong> in older men</li>
          <li><strong>Strenuous exercise:</strong> occasionally after heavy exertion</li>
          <li><strong>Medicines:</strong> such as blood thinners (warfarin, aspirin) — though these usually unmask bleeding rather than cause it</li>
        </ul>
        <p><strong>More serious causes</strong> that must be excluded include tumours of the bladder, kidney and prostate, urinary tract trauma and some kidney diseases.</p>

        <h2>Warning signs not to ignore</h2>
        <ul>
          <li>Painless blood in the urine — especially in people over 40–50, or smokers</li>
          <li>Blood clots or thoroughly red urine</li>
          <li>Blood with flank pain, fever or unexplained weight loss</li>
          <li>Recurrent bleeding even if it stops by itself</li>
        </ul>

        <h2>Evaluation and diagnosis</h2>
        <p>Assessment depends on your age, sex and history, but typically includes:</p>
        <ul>
          <li><strong>Urine analysis and culture</strong> to check for infection</li>
          <li><strong>Blood tests</strong>, including kidney function</li>
          <li><strong>Ultrasound of the kidneys and bladder</strong></li>
          <li><strong>CT urography</strong> to examine the kidneys and ureters in higher-risk patients</li>
          <li><strong>Cystoscopy</strong> (looking inside the bladder with a small camera) to inspect the bladder lining</li>
        </ul>
        <p>In many cases the work-up finds a harmless explanation — but completing the evaluation recommended by your doctor is important.</p>

        <div class="note"><strong>Important:</strong> Do not ignore blood in your urine, even if it happens once and stops on its own. A urology consultation can clarify the cause and give you peace of mind.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا وجود خون میکروسکوپی در ادرار خطرناک است؟', a: 'معمولاً نشانه بیماری جدی نیست، اما باید بررسی شود؛ به‌ویژه اگر تکرار شود یا با علائم دیگر همراه باشد.' },
        { q: 'آیا مصرف ویتامین یا غذا می‌تواند رنگ ادرار را قرمز کند؟', a: 'بله. چغندر، توت‌فرنگی و برخی داروها (مانند ریفامپین) می‌توانند ادرار را قرمز کنند. تنها آزمایش ادرار می‌تواند خون واقعی را از رنگ‌دهنده‌های غذایی تشخیص دهد.' }
      ],
      en: [
        { q: 'Is microscopic blood in urine dangerous?', a: 'It is usually not a sign of serious disease, but it should be evaluated — especially if it persists or comes with other symptoms.' },
        { q: 'Can food or vitamins turn urine red?', a: 'Yes. Beetroot, berries and certain medicines (such as rifampicin) can colour urine red. A urine test is the only way to tell true blood from dietary colouring.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: 'prostate-cancer-screening',
    category: 'cancers',
    featured: true,
    read: 6,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'غربالگری سرطان پروستات: PSA چیست و چه کسی باید بررسی شود؟',
      en: 'Prostate Cancer Screening: What Is PSA and Who Should Be Tested?'
    },
    excerpt: {
      fa: 'آزمایش PSA ابزار مهمی برای تشخیص زودهنگام سرطان پروستات است، اما تفسیر آن نیازمند تصمیم‌گیری مشترک با پزشک است.',
      en: 'The PSA test is an important tool for detecting prostate cancer early, but interpreting it requires shared decision-making with your doctor.'
    },
    takeaways: {
      fa: [
        'PSA پروتئینی است که پروستات می‌سازد و بالا بودن آن همیشه به معنی سرطان نیست.',
        'در مورد غربالگری، گفت‌وگوی مشترک با پزشک از حدود ۴۵ تا ۵۰ سالگی (زودتر در افراد پرخطر) توصیه می‌شود.',
        'تشخیص قطعی سرطان پروستات فقط با نمونه‌برداری (بیوپسی) ممکن است، نه فقط با آزمایش خون.'
      ],
      en: [
        'PSA is a protein made by the prostate; a raised level does not always mean cancer.',
        'Shared decision-making about screening is recommended from around age 45–50, earlier for higher-risk men.',
        'Prostate cancer can only be confirmed with a biopsy — not by a blood test alone.'
      ]
    },
    body: {
      fa: `
        <p>سرطان پروستات یکی از شایع‌ترین سرطان‌ها در مردان مسن است. بسیاری از این سرطان‌ها کندرشد هستند، اما برخی تهاجمی‌اند. هدف از غربالگری، یافتن سرطان در مراحل قابل‌درمان پیش از ایجاد علائم است.</p>

        <h2>PSA چیست؟</h2>
        <p><strong>PSA</strong> (آنتی‌ژن اختصاصی پروستات) پروتئینی است که سلول‌های پروستات تولید می‌کنند و مقدار آن در خون اندازه‌گیری می‌شود. سطح PSA می‌تواند در شرایط زیر نیز بالا رود:</p>
        <ul>
          <li>بزرگی خوش‌خیم پروستات (BPH)</li>
          <li>پروستاتیت یا عفونت پروستات</li>
          <li>عفونت ادراری یا دستکاری اخیر مجرا</li>
          <li>انزال یا ورزش سنگین در روزهای قبل آزمایش</li>
        </ul>
        <p>به همین دلیل، یک PSA بالا به‌تنهایی تشخیص سرطان نیست؛ بلکه نشانه‌ای برای بررسی بیشتر است.</p>

        <h2>چه کسی باید درباره غربالگری صحبت کند؟</h2>
        <p>توصیه‌ها در کشورها متفاوت است، اما رویکرد رایج بر <strong>تصمیم مشترک</strong> تأکید دارد:</p>
        <ul>
          <li>مردان ۵۰ تا ۶۹ سال با آگاهی از مزایا و محدودیت‌ها</li>
          <li>مردان ۴۵ ساله و بالاتر با سابقه خانوادگی سرطان پروستات</li>
          <li>افراد پرخطر (مانند برخی گروه‌های نژادی یا حاملان جهش‌های ژنتیکی BRCA) از سن پایین‌تر و با مشورت پزشک</li>
        </ul>
        <p>در مردان بالای ۷۰ سال یا با بیماری‌های همراه شدید، تصمیم‌گیری فردی‌تر است.</p>

        <h2>مراحل ارزیابی</h2>
        <ol>
          <li><strong>معاینه بالینی و شرح‌حال:</strong> شامل بررسی سابقه خانوادگی و معاینه پروستات</li>
          <li><strong>آزمایش PSA:</strong> گاهی همراه با بررسی سرعت یا نسبت آن (مانند PSA آزاد)</li>
          <li><strong>ام‌آر‌آی مولتی‌پارامتریک:</strong> در موارد منتخب، پیش از بیوپسی برای شناسایی ضایعات مشکوک</li>
          <li><strong>بیوپسی پروستات:</strong> تنها راه تأیید قطعی سرطان — معمولاً با هدایت سونوگرافی و بی‌حسی موضعی</li>
        </ol>

        <h2>مزایا و محدودیت‌های غربالگری</h2>
        <p><strong>مزایا:</strong> تشخیص زودهنگام سرطان‌های تهاجمی، درمان در مرحله قابل‌درمان و کاهش مرگ‌ومیر در مردان پرخطر.</p>
        <p><strong>محدودیت‌ها:</strong> نتایج مثبت کاذب، تشخیص سرطان‌های بی‌خطر که ممکن است به درمان‌های غیرضروری منجر شود و اضطراب ناشی از نتیجه غیرطبیعی. به همین دلیل پزشک با شما درباره مزایا و معایب صحبت می‌کند تا تصمیم آگاهانه بگیرید.</p>

        <h2>پیشگیری</h2>
        <p>رژیم غذایی سالم، فعالیت بدنی منظم و وزن متعادل به‌طور کلی خطر سرطان‌های پروستات را کاهش می‌دهد؛ اما هیچ روش اثبات‌شده‌ای برای پیشگیری کامل وجود ندارد.</p>

        <div class="note"><strong>نکته:</strong> اگر سابقه خانوادگی سرطان پروستات یا علائم ادراری دارید، با پزشک خود درباره زمان و ضرورت آزمایش PSA صحبت کنید.</div>
      `,
      en: `
        <p>Prostate cancer is one of the most common cancers in older men. Many cases grow slowly, but some are aggressive. The goal of screening is to find cancer early, when it is more treatable, before symptoms appear.</p>

        <h2>What is PSA?</h2>
        <p><strong>PSA</strong> (prostate-specific antigen) is a protein made by prostate cells that is measured in the blood. PSA can also rise in:</p>
        <ul>
          <li>Benign prostatic enlargement (BPH)</li>
          <li>Prostatitis or prostate infection</li>
          <li>Urinary infection or recent urinary tract instrumentation</li>
          <li>Ejaculation or strenuous exercise in the days before testing</li>
        </ul>
        <p>That is why a high PSA is not a diagnosis of cancer — it is a signal for further assessment.</p>

        <h2>Who should discuss screening?</h2>
        <p>Guidelines differ between countries, but the widely accepted approach is <strong>shared decision-making</strong>:</p>
        <ul>
          <li>Men aged 50–69, after discussing benefits and limitations</li>
          <li>Men from age 45 with a family history of prostate cancer</li>
          <li>Higher-risk men (certain ethnic groups, carriers of BRCA changes) from an earlier age, after specialist discussion</li>
        </ul>
        <p>For men over 70 or those with severe other illnesses, the decision should be individualised.</p>

        <h2>How assessment works</h2>
        <ol>
          <li><strong>History and physical examination:</strong> including family history and prostate examination</li>
          <li><strong>PSA testing:</strong> sometimes with refinements such as free PSA ratio or PSA velocity</li>
          <li><strong>Multiparametric MRI:</strong> in selected cases, before biopsy, to identify suspicious areas</li>
          <li><strong>Prostate biopsy:</strong> the only way to confirm cancer — usually ultrasound-guided and with local anaesthesia</li>
        </ol>

        <h2>Benefits and limits of screening</h2>
        <p><strong>Benefits:</strong> finding aggressive cancers early, treatment at a curable stage and reduced mortality in higher-risk men.</p>
        <p><strong>Limits:</strong> false-positive results, detection of harmless cancers that may lead to unnecessary treatment, and the anxiety of an abnormal test. That is why your doctor discusses both sides with you so you can make an informed choice.</p>

        <h2>Prevention</h2>
        <p>A healthy diet, regular physical activity and a healthy weight generally reduce the risk of many cancers, including prostate cancer — though no proven method exists to prevent it completely.</p>

        <div class="note"><strong>Tip:</strong> If you have a family history of prostate cancer or urinary symptoms, talk to your doctor about whether and when to have a PSA test.</div>
      `
    },
    faq: {
      fa: [
        { q: 'PSA بالا قطعاً به معنی سرطان است؟', a: 'خیر. عفونت، بزرگی خوش‌خیم پروستات و حتی ورزش یا انزال می‌توانند PSA را بالا ببرند. پزشک ممکن است آزمایش را تکرار کند یا به MRI و بیوپسی ارجاع دهد.' },
        { q: 'آیا بیوپسی پروستات دردناک است؟', a: 'بیوپسی با بی‌حسی موضعی انجام می‌شود و معمولاً به‌صورت سرپایی است. ممکن است چند روز خونریزی خفیف در ادرار یا مایع منی داشته باشید که معمولاً خودبه‌خود رفع می‌شود.' }
      ],
      en: [
        { q: 'Does a high PSA mean cancer for sure?', a: 'No. Infection, benign prostate enlargement, and even exercise or ejaculation can raise PSA. Your doctor may repeat the test or refer you for MRI and possibly biopsy.' },
        { q: 'Is a prostate biopsy painful?', a: 'Biopsy is performed with local anaesthesia and is usually an outpatient procedure. Mild blood in urine or semen for a few days is common and usually settles by itself.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: 'urinary-tract-infection',
    category: 'infections',
    featured: true,
    read: 5,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'عفونت ادراری: علت، درمان و پیشگیری',
      en: 'Urinary Tract Infection: Causes, Treatment and Prevention'
    },
    excerpt: {
      fa: 'عفونت ادراری بسیار شایع است اما همه موارد به آنتی‌بیوتیک نیاز ندارند. با علائم، علائم هشدار و مصرف درست آنتی‌بیوتیک آشنا شوید.',
      en: 'Urinary infections are very common, but not every case needs antibiotics. Learn the symptoms, warning signs and how to use antibiotics wisely.'
    },
    takeaways: {
      fa: [
        'سوزش، تکرر و تیرکشیدن ادرار از علائم شایع عفونت ادراری تحتانی هستند.',
        'تب، لرز و درد پهلو می‌تواند نشانه عفونت کلیه باشد و نیاز به مراجعه فوری دارد.',
        'نوشیدن آب کافی، ادرار نکردن طولانی و مصرف آنتی‌بیوتیک فقط با تجویز پزشک از نکات مهم پیشگیری و درمان است.'
      ],
      en: [
        'Burning, frequency and urgency are classic signs of a lower urinary tract infection.',
        'Fever, chills and flank pain may indicate a kidney infection and need prompt medical care.',
        'Drinking enough water, not holding urine and taking antibiotics only when prescribed are key to prevention and treatment.'
      ]
    },
    body: {
      fa: `
        <p>عفونت ادراری (UTI) به آلودگی هر بخش از دستگاه ادراری با باکتری‌ها گفته می‌شود. بیشتر عفونت‌ها مثانه (سیستیت) را درگیر می‌کنند، اما ممکن است به کلیه‌ها (پیلونفریت) هم برسند.</p>

        <h2>علائم شایع</h2>
        <ul>
          <li>سوزش یا درد هنگام ادرار</li>
          <li>تکرر و فوریت ادرار</li>
          <li>ادرار تیره، کدر یا بدبو</li>
          <li>احساس فشار در زیر شکم</li>
          <li>در سالمندان: گیجی یا تغییر وضعیت عمومی بدون علائم کلاسیک</li>
        </ul>

        <h2>علائمی که نیاز به مراجعه فوری دارند</h2>
        <ul>
          <li>تب و لرز</li>
          <li>درد در پهلو یا پشت</li>
          <li>تهوع و استفراغ</li>
          <li>خون در ادرار</li>
          <li>عفونت ادراری در بارداری، مردان یا کودکان — که همیشه نیاز به بررسی دقیق‌تر دارد</li>
        </ul>

        <h2>درمان</h2>
        <p>در عفونت ادراری ساده، پزشک ممکن است بر اساس علائم آنتی‌بیوتیک تجویز کند. در موارد پیچیده یا عودکننده، کشت ادرار برای انتخاب آنتی‌بیوتیک مناسب ضروری است. نکات مهم:</p>
        <ul>
          <li>دوره کامل آنتی‌بیوتیک را مصرف کنید، حتی اگر علائم زودتر بهتر شدند</li>
          <li>آنتی‌بیوتیک را خودسرانه شروع یا قطع نکنید</li>
          <li>مصرف آب کافی به دفع باکتری‌ها کمک می‌کند</li>
          <li>مسکن‌های ساده برای درد و تب ممکن است کمک‌کننده باشند</li>
        </ul>

        <h2>چه زمانی باید به اورولوژیست ارجاع داده شوید؟</h2>
        <p>عفونت‌های مکرر، عفونت در مردان، وجود خون، سنگ یا انسداد ادراری، یا عفونت مقاوم به درمان نیاز به بررسی بیشتر دارد تا علل زمینه‌ای مانند انسداد، رفلاکس یا اختلال عملکرد مثانه بررسی شوند.</p>

        <h2>پیشگیری</h2>
        <ul>
          <li>نوشیدن آب کافی در طول روز</li>
          <li>ادرار نکردن برای مدت طولانی و تخلیه کامل مثانه</li>
          <li>رعایت بهداشت ناحیه تناسلی</li>
          <li>در زنان: ادرار کردن پس از رابطه جنسی</li>
          <li>کنترل بیماری‌های زمینه‌ای مانند دیابت</li>
          <li>در یائسگی، برخی زنان از تجویز موضعی استروژن (با نظر پزشک) سود می‌برند</li>
        </ul>

        <div class="note"><strong>یادآوری:</strong> اگر علائم شما با تب، درد پهلو یا استفراغ همراه است یا باردار هستید، همان روز به پزشک مراجعه کنید.</div>
      `,
      en: `
        <p>A urinary tract infection (UTI) is caused by bacteria in any part of the urinary system. Most infections involve the bladder (cystitis), but they can spread to the kidneys (pyelonephritis).</p>

        <h2>Common symptoms</h2>
        <ul>
          <li>Burning or pain when urinating</li>
          <li>Frequency and urgency</li>
          <li>Dark, cloudy or strong-smelling urine</li>
          <li>Pressure or discomfort in the lower abdomen</li>
          <li>In older adults: confusion or a general change in condition without classic symptoms</li>
        </ul>

        <h2>Signs that need urgent care</h2>
        <ul>
          <li>Fever and chills</li>
          <li>Flank or back pain</li>
          <li>Nausea and vomiting</li>
          <li>Blood in the urine</li>
          <li>UTI during pregnancy, or in men or children — always requires closer evaluation</li>
        </ul>

        <h2>Treatment</h2>
        <p>For an uncomplicated bladder infection, your doctor may prescribe an antibiotic based on your symptoms. In complicated or recurrent cases, a urine culture is important to choose the right antibiotic. Key points:</p>
        <ul>
          <li>Finish the full course of antibiotics, even if you feel better sooner</li>
          <li>Do not start or stop antibiotics on your own</li>
          <li>Drinking enough water helps flush bacteria</li>
          <li>Simple painkillers may help with pain and fever</li>
        </ul>

        <h2>When to see a urologist</h2>
        <p>Recurrent infections, any UTI in men, blood in the urine, stones or obstruction, or infections that do not respond to treatment deserve further assessment to look for underlying causes such as obstruction, reflux or bladder dysfunction.</p>

        <h2>Prevention</h2>
        <ul>
          <li>Stay well hydrated throughout the day</li>
          <li>Do not hold urine for long periods, and empty your bladder fully</li>
          <li>Maintain genital hygiene</li>
          <li>For women: urinating after sexual intercourse</li>
          <li>Control conditions such as diabetes</li>
          <li>After menopause, some women benefit from local oestrogen (discuss with your doctor)</li>
        </ul>

        <div class="note"><strong>Remember:</strong> If you have fever, flank pain or vomiting, or if you are pregnant, see a doctor the same day.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا عفونت ادراری از راه جنسی منتقل می‌شود؟', a: 'عفونت ادراری معمولاً بیماری مقاربتی محسوب نمی‌شود، اما رابطه جنسی می‌تواند با انتقال باکتری‌های روده به مجرای ادرار خطر عفونت را در زنان افزایش دهد.' },
        { q: 'چرا عفونت ادراری در مردان جدی‌تر است؟', a: 'زیرا در مردان کمتر شایع است و ممکن است نشانه مشکل زمینه‌ای مانند بزرگی پروستات یا انسداد باشد؛ بنابراین همیشه بررسی اورولوژی توصیه می‌شود.' }
      ],
      en: [
        { q: 'Is a UTI a sexually transmitted infection?', a: 'A UTI is not considered an STI, but intercourse can move bacteria from the bowel to the urethra and increase the risk in women.' },
        { q: 'Why is a UTI taken more seriously in men?', a: 'UTIs are less common in men and may point to an underlying problem such as prostate enlargement or obstruction, so urologic assessment is always recommended.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: 'varicocele-and-fertility',
    category: 'mens-health',
    featured: true,
    read: 5,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'واریکوسل و ناباروری مردان: آنچه باید بدانید',
      en: 'Varicocele and Male Infertility: What You Should Know'
    },
    excerpt: {
      fa: 'واریکوسل گشادی وریدهای بیضه است و شایع‌ترین علت قابل‌درمان ناباروری مردان به شمار می‌رود. با علائم، تشخیص و گزینه‌های درمان آشنا شوید.',
      en: 'A varicocele is a dilation of the veins around the testicle and a common, treatable contributor to male infertility. Learn the signs, diagnosis and treatment options.'
    },
    takeaways: {
      fa: [
        'واریکوسل معمولاً در سمت چپ و به‌صورت احساس سنگینی یا توده کرم‌مانند در کیسه بیضه ظاهر می‌شود.',
        'واریکوسل می‌تواند بر کیفیت اسپرم اثر بگذارد، اما همه موارد نیاز به درمان ندارند.',
        'در صورت درد، ناباروری یا تحلیل رفتن بیضه، گزینه‌هایی مانند میکروسرجری واریکوسلکتومی یا امبولیزاسیون بررسی می‌شود.'
      ],
      en: [
        'A varicocele usually occurs on the left and may feel like heaviness or a "bag of worms" in the scrotum.',
        'Varicoceles can affect sperm quality, but not every case needs treatment.',
        'For pain, infertility or testicular shrinkage, options include microsurgical varicocelectomy or embolization.'
      ]
    },
    body: {
      fa: `
        <p><strong>واریکوسل</strong> به گشاد شدن غیرطبیعی وریدهای شبکه‌ای اطراف بیضه گفته می‌شود؛ چیزی شبیه واریس پا اما در کیسه بیضه. این وضعیت در نوجوانان و مردان جوان شایع است و بیشتر در سمت چپ دیده می‌شود.</p>

        <h2>علائم</h2>
        <ul>
          <li>احساس سنگینی یا درد مبهم در کیسه بیضه که با ایستادن یا فعالیت طولانی بیشتر می‌شود</li>
          <li>توده نرم و پیچ‌خورده در بالای بیضه (شبیه کیسه کرم)</li>
          <li>کاهش حجم بیضه در موارد شدید یا طولانی‌مدت</li>
          <li>گاهی هیچ علامتی ندارد و در بررسی ناباروری کشف می‌شود</li>
        </ul>

        <h2>ارتباط واریکوسل با ناباروری</h2>
        <p>واریکوسل می‌تواند دمای بیضه را بالا ببرد و بر تولید و کیفیت اسپرم اثر منفی بگذارد (کاهش تعداد، تحرک یا شکل طبیعی اسپرم). با این حال، بسیاری از مردان با واریکوسل باروری طبیعی دارند. ارزیابی زوج نابارور معمولاً شامل <strong>آنالیز اسپرم</strong> و بررسی کامل مرد و زن است.</p>

        <h2>تشخیص</h2>
        <ul>
          <li><strong>معاینه بالینی</strong> در حالت ایستاده و در حین زور زدن (مانور والسالوا)</li>
          <li><strong>سونوگرافی کیسه بیضه با داپلر</strong> در صورت نیاز برای تأیید و اندازه‌گیری</li>
          <li><strong>آنالیز اسپرم</strong> در مردانی که ناباروری دارند</li>
        </ul>

        <h2>چه زمانی واریکوسل درمان می‌شود؟</h2>
        <p>همه واریکوسل‌ها نیاز به عمل ندارند. درمان معمولاً در این موارد مطرح می‌شود:</p>
        <ul>
          <li>ناباروری با اختلال قابل‌توجه در اسپرم</li>
          <li>درد مزمن آزاردهنده که با درمان‌های حمایتی بهتر نشده است</li>
          <li>تحلیل رفتن پیش‌رونده بیضه در نوجوانان یا مردان جوان</li>
        </ul>

        <h2>گزینه‌های درمان</h2>
        <ul>
          <li><strong>میکروسرجری واریکوسلکتومی:</strong> بستن وریدهای غیرطبیعی از طریق برش کوچک با ذره‌بین جراحی — روشی با کمترین عود و عوارض</li>
          <li><strong>امبولیزاسیون:</strong> بستن وریدها از طریق کاتتر و رادیولوژی مداخله‌ای (بدون جراحی باز)</li>
          <li><strong>درمان حمایتی:</strong> در موارد خفیف بدون درد یا بدون مشکل باروری</li>
        </ul>
        <p>بعد از جراحی، بهبود کیفیت اسپرم ممکن است چند ماه زمان ببرد و همه بیماران به یک اندازه پاسخ نمی‌دهند.</p>

        <div class="note"><strong>نکته:</strong> اگر احساس توده یا سنگینی در کیسه بیضه دارید، یا به‌ویژه اگر توده سفت و بدون درد است، برای معاینه به پزشک مراجعه کنید تا از علل جدی‌تر مطمئن شوید.</div>
      `,
      en: `
        <p>A <strong>varicocele</strong> is an abnormal dilation of the veins surrounding the testicle — similar to varicose veins, but in the scrotum. It is common in adolescents and young men and occurs most often on the left side.</p>

        <h2>Symptoms</h2>
        <ul>
          <li>A dull ache or heaviness in the scrotum that worsens with standing or prolonged activity</li>
          <li>A soft, tangled mass above the testicle (often described as a "bag of worms")</li>
          <li>Shrinkage of the testicle in severe or longstanding cases</li>
          <li>Sometimes no symptoms at all — it may be discovered during an infertility work-up</li>
        </ul>

        <h2>How a varicocele relates to infertility</h2>
        <p>A varicocele can raise testicular temperature and negatively affect sperm production and quality (count, motility or normal shape). However, many men with a varicocele remain fertile. Assessment of an infertile couple usually includes <strong>semen analysis</strong> and a full evaluation of both partners.</p>

        <h2>Diagnosis</h2>
        <ul>
          <li><strong>Physical examination</strong> while standing and straining (Valsalva manoeuvre)</li>
          <li><strong>Scrotal ultrasound with Doppler</strong> when needed for confirmation and measurement</li>
          <li><strong>Semen analysis</strong> in men with fertility concerns</li>
        </ul>

        <h2>When is a varicocele treated?</h2>
        <p>Not every varicocele needs intervention. Treatment is usually considered for:</p>
        <ul>
          <li>Infertility with significant sperm abnormalities</li>
          <li>Chronic bothersome pain that has not improved with supportive care</li>
          <li>Progressive shrinkage of the testicle in adolescents or young men</li>
        </ul>

        <h2>Treatment options</h2>
        <ul>
          <li><strong>Microsurgical varicocelectomy:</strong> ligating the abnormal veins through a small incision using an operating microscope — associated with low recurrence and few complications</li>
          <li><strong>Embolization:</strong> blocking the veins through a catheter by interventional radiology, with no open surgery</li>
          <li><strong>Supportive care:</strong> for mild cases without pain or fertility problems</li>
        </ul>
        <p>After treatment, sperm improvement may take several months, and not every patient responds equally.</p>

        <div class="note"><strong>Tip:</strong> If you feel a lump or heaviness in the scrotum — especially a firm, painless lump — see a doctor to rule out more serious conditions.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا واریکوسل همیشه باعث ناباروری می‌شود؟', a: 'خیر. بسیاری از مردان با واریکوسل باروری طبیعی دارند. تأثیر آن بر باروری با آنالیز اسپرم و ارزیابی بالینی سنجیده می‌شود.' },
        { q: 'آیا واریکوسل بعد از جراحی برمی‌گردد؟', a: 'عود پس از میکروسرجری نادر است اما ممکن است رخ دهد. انتخاب روش مناسب و تجربه جراح نقش مهمی در کاهش عود دارد.' }
      ],
      en: [
        { q: 'Does a varicocele always cause infertility?', a: 'No. Many men with a varicocele are fertile. Its impact is assessed with semen analysis and clinical evaluation.' },
        { q: 'Can a varicocele come back after surgery?', a: 'Recurrence after microsurgery is uncommon but possible. Choosing the right technique and an experienced surgeon reduces the risk.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: 'ureteral-stent-after-surgery',
    category: 'surgery',
    featured: false,
    read: 5,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'استنت حالب (دبل جی): بعد از جراحی چه انتظاری داشته باشیم؟',
      en: 'Ureteral Stent (Double-J): What to Expect After Surgery'
    },
    excerpt: {
      fa: 'استنت حالب لوله باریکی است که برای تخلیه ادرار از کلیه موقتاً قرار داده می‌شود. با علائم طبیعی، مراقبت‌ها و زمان برداشتن آن آشنا شوید.',
      en: 'A ureteral stent is a thin tube temporarily placed to drain urine from the kidney. Learn about normal symptoms, care tips and when it must be removed.'
    },
    takeaways: {
      fa: [
        'استنت حالب معمولاً پس از جراحی سنگ یا تنگی حالب برای چند روز تا چند هفته گذاشته می‌شود.',
        'تکرر، سوزش خفیف و خون مختصر در ادرار شایع و معمولاً موقتی است.',
        'هرگز برداشتن استنت را به تأخیر نیندازید؛ استنت فراموش‌شده می‌تواند عوارض جدی ایجاد کند.'
      ],
      en: [
        'A ureteral stent is usually placed for days to a few weeks after stone or stricture surgery.',
        'Mild frequency, burning and a little blood in the urine are common and usually temporary.',
        'Never delay stent removal — a forgotten stent can cause serious complications.'
      ]
    },
    body: {
      fa: `
        <p><strong>استنت حالب</strong> (که به آن دبل جی یا DJ گفته می‌شود) لوله باریک و نرمی است که در حالب قرار می‌گیرد تا ادرار از کلیه به مثانه برسد. این استنت معمولاً بعد از جراحی سنگ، تنگی حالب یا جراحی‌های لگنی موقتاً گذاشته می‌شود تا تورم و انسداد برطرف شود.</p>

        <h2>علائم شایع در زمان وجود استنت</h2>
        <p>بسیاری از بیماران استنت را به‌خوبی تحمل می‌کنند، اما این علائم شایع‌اند:</p>
        <ul>
          <li>تکرر و فوریت ادرار</li>
          <li>سوزش یا احساس فشار هنگام ادرار</li>
          <li>خون مختصر در ادرار، به‌ویژه بعد از فعالیت</li>
          <li>ناراحتی خفیف در پهلو هنگام ادرار کردن</li>
          <li>گاهی نیاز به ادرار شبانه</li>
        </ul>
        <p>این علائم معمولاً با استراحت، نوشیدن آب و داروهای تجویزی کنترل می‌شوند.</p>

        <h2>مراقبت‌های روزانه</h2>
        <ul>
          <li>مایعات کافی بنوشید تا ادرار رقیق و جریان آن روان باشد</li>
          <li>فعالیت‌های روزمره معمولاً آزاد است، اما از ورزش سنگین و بلند کردن اجسام سنگین تا دستور پزشک پرهیز کنید</li>
          <li>داروهای تجویزی (مانند مسکن یا داروهای کاهش علائم) را طبق دستور مصرف کنید</li>
          <li>در صورت امکان، از یبوست پیشگیری کنید</li>
        </ul>

        <h2>چه زمانی باید فوراً مراجعه کرد؟</h2>
        <ul>
          <li>تب و لرز</li>
          <li>درد شدید پهلو یا عدم دفع ادرار</li>
          <li>خون‌ریزی قابل‌توجه یا ادرار کاملاً قرمز</li>
          <li>خروج استنت یا احساس جابه‌جایی آن</li>
          <li>تهوع و استفراغ مقاوم</li>
        </ul>

        <h2>برداشتن استنت</h2>
        <p>استنت باید در زمان تعیین‌شده توسط پزشک برداشته شود؛ این کار معمولاً سرپایی و با یک دوربین باریک از طریق مجرا انجام می‌شود و چند دقیقه طول می‌کشد. تاریخ برداشتن را در تقویم علامت بزنید و در صورت فراموشی یا تأخیر، حتماً با مطب تماس بگیرید.</p>

        <div class="note"><strong>هشدار:</strong> استنت فراموش‌شده می‌تواند رسوب کند، عفونت یا آسیب کلیه ایجاد کند. اگر تاریخ برداشتن استنت را فراموش کرده‌اید، همین امروز با پزشک خود تماس بگیرید.</div>
      `,
      en: `
        <p>A <strong>ureteral stent</strong> (also called a double-J stent) is a thin, flexible tube placed in the ureter to keep urine flowing from the kidney to the bladder. It is usually placed temporarily after stone surgery, stricture treatment or pelvic surgery to allow swelling and obstruction to settle.</p>

        <h2>Common symptoms while the stent is in place</h2>
        <p>Many patients tolerate the stent well, but these symptoms are common:</p>
        <ul>
          <li>Frequency and urgency</li>
          <li>Burning or pressure when urinating</li>
          <li>A small amount of blood in the urine, especially after activity</li>
          <li>Mild flank discomfort while passing urine</li>
          <li>Sometimes needing to urinate at night</li>
        </ul>
        <p>These usually settle with rest, fluids and any medication your doctor prescribes.</p>

        <h2>Day-to-day care</h2>
        <ul>
          <li>Drink enough fluids so urine stays dilute and flowing</li>
          <li>Normal daily activity is usually fine, but avoid heavy exercise and lifting until your doctor says otherwise</li>
          <li>Take prescribed medicines (pain relief or symptom control) as directed</li>
          <li>Prevent constipation if possible</li>
        </ul>

        <h2>When to seek urgent care</h2>
        <ul>
          <li>Fever and chills</li>
          <li>Severe flank pain or inability to pass urine</li>
          <li>Heavy bleeding or completely red urine</li>
          <li>The stent comes out, or you feel it has moved</li>
          <li>Persistent nausea and vomiting</li>
        </ul>

        <h2>Stent removal</h2>
        <p>The stent must be removed on the date your doctor sets. Removal is usually a quick outpatient procedure, done through the urethra with a thin camera, and takes only a few minutes. Mark the date in your calendar — and if you are unsure about the timing, contact the clinic.</p>

        <div class="note"><strong>Warning:</strong> A forgotten stent can encrust, cause infection or damage the kidney. If you have lost track of your removal date, call your doctor today.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا ممکن است در زمان وجود استنت ورزش کنم؟', a: 'پیاده‌روی سبک معمولاً مشکلی ندارد، اما ورزش سنگین و بلند کردن اجسام سنگین ممکن است خون در ادرار را بیشتر کند. قبل از شروع ورزش با پزشک خود مشورت کنید.' },
        { q: 'برداشتن استنت چقدر طول می‌کشد و دردناک است؟', a: 'برداشتن استنت معمولاً چند دقیقه طول می‌کشد و اغلب با ناراحتی خفیف و کوتاه همراه است. در صورت نیاز می‌توان از بی‌حسی موضعی استفاده کرد.' }
      ],
      en: [
        { q: 'Can I exercise while I have a stent?', a: 'Light walking is usually fine, but heavy exercise and lifting may increase blood in the urine. Ask your doctor before resuming intense activity.' },
        { q: 'How long does stent removal take, and does it hurt?', a: 'Removal usually takes a few minutes and causes only brief, mild discomfort. Local anaesthesia can be used if needed.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: 'undescended-testis-children',
    category: 'pediatric',
    featured: false,
    read: 4,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'بیضه نزول‌نکرده در کودکان: زمان مراجعه و درمان',
      en: 'Undescended Testis in Children: When to Seek Care and How It Is Treated'
    },
    excerpt: {
      fa: 'بیضه نزول‌نکرده شایع‌ترین مشکل اورولوژی در پسران است. با زمان مناسب مراجعه، اهمیت پیگیری و گزینه‌های درمان آشنا شوید.',
      en: 'An undescended testis is the most common urologic condition in boys. Learn about the right time to seek care, why follow-up matters and treatment options.'
    },
    takeaways: {
      fa: [
        'در بیشتر پسران، بیضه تا چند ماه اول پس از تولد خودبه‌خود پایین می‌آید.',
        'اگر بیضه تا ۶ ماهگی نزول نکند، ارجاع به اورولوژیست کودکان و بررسی جراحی در ۶ تا ۱۸ ماهگی توصیه می‌شود.',
        'درمان به‌موقع، خطر مشکلات باروری و سرطان بیضه در آینده را کاهش می‌دهد.'
      ],
      en: [
        'In most boys, the testicle descends on its own during the first few months of life.',
        'If it has not descended by 6 months, referral to a pediatric urologist and surgery between 6 and 18 months is recommended.',
        'Timely treatment lowers the risk of future fertility problems and testicular cancer.'
      ]
    },
    body: {
      fa: `
        <p><strong>بیضه نزول‌نکرده</strong> (کریپتورکیدیسم) وقتی است که یک یا هر دو بیضه در کیسه بیضه قرار نگرفته باشند. بیضه‌ها معمولاً در دوران جنینی از شکم به کیسه بیضه حرکت می‌کنند و این مسیر ممکن است کامل نشود.</p>

        <h2>چرا مهم است؟</h2>
        <p>قرار گرفتن بیضه در دمای مناسب کیسه بیضه برای عملکرد طبیعی آن ضروری است. بیضه نزول‌نکرده در صورت عدم درمان با موارد زیر مرتبط است:</p>
        <ul>
          <li>کاهش کیفیت و تعداد اسپرم در بزرگسالی</li>
          <li>افزایش خطر سرطان بیضه (هرچند خطر مطلق پایین است)</li>
          <li>افزایش خطر پیچش بیضه و فتق کشاله ران</li>
        </ul>

        <h2>زمان مراجعه</h2>
        <ul>
          <li>در نوزادان، بیشتر بیضه‌های نزول‌نکرده طی <strong>۳ تا ۶ ماه اول</strong> خودبه‌خود پایین می‌آیند.</li>
          <li>اگر بیضه تا <strong>۶ ماهگی</strong> در کیسه بیضه قرار نگرفته باشد، معمولاً خودبه‌خود پایین نمی‌آید و ارجاع به پزشک توصیه می‌شود.</li>
          <li>بهترین زمان جراحی معمولاً بین <strong>۶ تا ۱۸ ماهگی</strong> است.</li>
        </ul>

        <h2>تشخیص</h2>
        <p>پزشک با معاینه دقیق شکم و کشاله ران و گاهی سونوگرافی، وضعیت بیضه را بررسی می‌کند و نوع آن را مشخص می‌کند. گاهی بیضه در معاینه دیده نمی‌شود و بررسی دقیق‌تر لازم است.</p>

        <h2>درمان</h2>
        <p><strong>اُرکیوپکسی</strong> یا جراحی نزول بیضه، روش اصلی درمان است: بیضه از طریق برشی کوچک در کشاله ران آزاد و در کیسه بیضه ثابت می‌شود. این جراحی کوتاه، معمولاً سرپایی و با عوارض کم انجام می‌شود.</p>

        <h2>پیگیری بعد از درمان</h2>
        <p>حتی پس از جراحی موفق، برخی اطفال به پیگیری طولانی‌مدت نیاز دارند؛ از جمله معاینه دوره‌ای، بررسی رشد بیضه و آموزش خودآزمایی بیضه در سنین نوجوانی. در مواردی که بیضه در معاینه دیده نشده یا جراحی قبلی ناموفق بوده، ارزیابی تخصصی بیشتری لازم است.</p>

        <div class="note"><strong>برای والدین:</strong> اگر در معاینه نوزاد یا شیرخوار خود بیضه‌ای را در کیسه بیضه نمی‌بینید، در ویزیت بعدی با پزشک در میان بگذارید؛ تشخیص و درمان به‌موقع اهمیت زیادی دارد.</div>
      `,
      en: `
        <p>An <strong>undescended testis</strong> (cryptorchidism) means one or both testicles have not reached the scrotum. Testicles normally move from the abdomen into the scrotum during fetal development, and this journey may not complete.</p>

        <h2>Why it matters</h2>
        <p>The lower temperature of the scrotum is important for normal testicular function. An undescended testis left untreated is associated with:</p>
        <ul>
          <li>Lower sperm count and quality in adulthood</li>
          <li>An increased risk of testicular cancer (though the absolute risk is low)</li>
          <li>A higher risk of testicular torsion and inguinal hernia</li>
        </ul>

        <h2>When to seek care</h2>
        <ul>
          <li>In newborns, most undescended testicles come down on their own during the <strong>first 3–6 months</strong>.</li>
          <li>If the testis has not descended by <strong>6 months of age</strong>, it usually will not descend by itself and referral is recommended.</li>
          <li>The best window for surgery is usually between <strong>6 and 18 months</strong>.</li>
        </ul>

        <h2>Diagnosis</h2>
        <p>A careful examination of the abdomen and groin, sometimes with ultrasound, clarifies the type and location of the testis. Occasionally the testis cannot be felt and further assessment is needed.</p>

        <h2>Treatment</h2>
        <p><strong>Orchiopexy</strong> is the main treatment: the testicle is freed through a small groin incision and fixed in the scrotum. It is a short, usually day-case operation with a low complication rate.</p>

        <h2>Follow-up after treatment</h2>
        <p>Even after successful surgery, some boys need long-term follow-up, including periodic examination, monitoring testicular growth and learning testicular self-examination in adolescence. If the testis cannot be felt or a previous repair failed, further specialist assessment is needed.</p>

        <div class="note"><strong>For parents:</strong> If you cannot feel the testicle in your baby's scrotum, mention it at the next check-up. Early diagnosis and treatment matter.</div>
      `
    },
    faq: {
      fa: [
        { q: 'آیا بیضه نزول‌نکرده خودبه‌خود درمان می‌شود؟', a: 'در چند ماه اول زندگی ممکن است خودبه‌خود پایین بیاید. اما اگر تا ۶ ماهگی نزول نکند، معمولاً نیاز به جراحی دارد.' },
        { q: 'آیا جراحی بیضه نزول‌نکرده ایمن است؟', a: 'بله، اُرکیوپکسی یکی از جراحی‌های رایج و کم‌خطر در کودکان است و معمولاً به‌صورت سرپایی انجام می‌شود.' }
      ],
      en: [
        { q: 'Does an undescended testis resolve on its own?', a: 'It may descend by itself in the first few months of life. If it has not descended by 6 months, surgery is usually needed.' },
        { q: 'Is surgery for an undescended testis safe?', a: 'Yes. Orchiopexy is a common, low-risk pediatric operation and is usually done as day surgery.' }
      ]
    }
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: 'testicular-self-examination',
    category: 'cancers',
    featured: false,
    read: 4,
    date: { fa: 'دی ۱۴۰۵', en: 'December 2026' },
    title: {
      fa: 'معاینه بیضه: چه زمانی و چگونه؟',
      en: 'Testicular Self-Examination: When and How'
    },
    excerpt: {
      fa: 'سرطان بیضه در صورت تشخیص زودهنگام قابل‌درمان است. با معاینه ماهانه بیضه، شناخت توده‌های خوش‌خیم شایع و علائم هشدار آشنا شوید.',
      en: 'Testicular cancer is highly treatable when found early. Learn monthly self-examination, common harmless lumps and warning signs.'
    },
    takeaways: {
      fa: [
        'بهترین زمان معاینه ماهانه، چند دقیقه بعد از دوش آب گرم است.',
        'توده سفت، بدون درد و غیرقابل‌رد از بیضه طبیعی، مهم‌ترین علامت هشدار است.',
        'درد ناگهانی و شدید بیضه یک اورژانس است و نیاز به مراجعه فوری دارد.'
      ],
      en: [
        'The best time for a monthly check is a few minutes after a warm shower.',
        'A firm, painless lump that does not move separately from the testicle is the key warning sign.',
        'Sudden, severe testicular pain is an emergency and needs immediate care.'
      ]
    },
    body: {
      fa: `
        <p><strong>سرطان بیضه</strong> شایع‌ترین سرطان جامد در مردان جوان (به‌ویژه ۱۵ تا ۳۵ سال) است؛ اما در صورت تشخیص در مراحل اولیه، از قابل‌درمان‌ترین سرطان‌ها به شمار می‌رود. معاینه منظم بیضه کمک می‌کند تغییرات را زودتر بشناسید.</p>

        <h2>چگونه بیضه را معاینه کنیم؟</h2>
        <ol>
          <li>بهترین زمان، چند دقیقه پس از دوش یا حمام آب گرم است، وقتی پوست کیسه بیضه شل شده است.</li>
          <li>در حالت ایستاده، هر بیضه را بین شست و انگشتان سبابه و میانی بگیرید و به‌آرامی بین انگشتان بغلتانید.</li>
          <li>بیضه‌ها معمولاً صاف و غده‌ای‌شکل‌اند؛ بیضه چپ اغلب کمی پایین‌تر از راست قرار دارد.</li>
          <li>رقبای اطراف بیضه (اپیدیدیم) در بخش پشتی-فوقانی ممکن است مانند یک برجستگی نرم و مجزا لمس شوند — این طبیعی است.</li>
          <li>هر دو بیضه را مقایسه کنید و تغییرات را به خاطر بسپارید.</li>
        </ol>

        <h2>توده‌های خوش‌خیم شایع</h2>
        <ul>
          <li><strong>کیست اپیدیدیم:</strong> توده نرم و بی‌درد در بالای بیضه، خارج از خود بیضه</li>
          <li><strong>هیدروسل:</strong> تجمع مایع اطراف بیضه که بیضه را بزرگ نشان می‌دهد</li>
          <li><strong>واریکوسل:</strong> گشادی وریدها که شبیه کیسه کرم است</li>
        </ul>
        <p>این موارد معمولاً خوش‌خیم‌اند، اما تشخیص قطعی فقط با معاینه و سونوگرافی ممکن است.</p>

        <h2>علائم هشدار</h2>
        <ul>
          <li>توده سفت، بی‌درد یا با درد مبهم که نمی‌توان آن را از بیضه جدا کرد</li>
          <li>بزرگ شدن یا سنگین شدن یک بیضه</li>
          <li>سابقه بیضه نزول‌نکرده یا جراحی بیضه در کودکی</li>
          <li>تغییر قوام یا برجستگی جدید در بیضه</li>
        </ul>

        <h2>چه زمانی فوراً مراجعه کنیم؟</h2>
        <p><strong>درد ناگهانی و شدید بیضه همراه با تهوع و استفراغ</strong> ممکن است نشانه پیچش بیضه (تورشن) باشد — یک اورژانس جراحی که تشخیص و درمان آن در چند ساعت اول حیاتی است. همچنین در صورت مشاهده توده یا تورم جدید، در اسرع وقت به پزشک مراجعه کنید.</p>

        <div class="note"><strong>یادآوری:</strong> پیدا کردن توده در بیضه همیشه به معنی سرطان نیست؛ اما بررسی سریع و سونوگرافی می‌تواند تشخیص را روشن کند و در صورت نیاز درمان را زود شروع کند.</div>
      `,
      en: `
        <p><strong>Testicular cancer</strong> is the most common solid cancer in young men (especially aged 15–35), but when found early it is one of the most treatable cancers. Regular self-examination helps you recognise changes early.</p>

        <h2>How to examine your testicles</h2>
        <ol>
          <li>The best time is a few minutes after a warm shower or bath, when the scrotal skin is relaxed.</li>
          <li>Standing, hold each testicle between your thumb and the index and middle fingers and gently roll it.</li>
          <li>Testicles are usually smooth and oval; the left one often hangs slightly lower than the right.</li>
          <li>The epididymis at the back and top of each testicle may feel like a soft, separate ridge — this is normal.</li>
          <li>Compare both sides and get to know what is normal for you.</li>
        </ol>

        <h2>Common harmless lumps</h2>
        <ul>
          <li><strong>Epididymal cyst:</strong> a soft, painless lump above the testicle, separate from it</li>
          <li><strong>Hydrocele:</strong> fluid around the testicle that makes it look enlarged</li>
          <li><strong>Varicocele:</strong> dilated veins that feel like a bag of worms</li>
        </ul>
        <p>These are usually benign, but the only way to be sure is through examination and ultrasound.</p>

        <h2>Warning signs</h2>
        <ul>
          <li>A firm, painless (or mildly aching) lump that cannot be separated from the testicle</li>
          <li>Enlargement or heaviness of one testicle</li>
          <li>A history of undescended testis or childhood testicular surgery</li>
          <li>A change in texture or a new bump in the testicle</li>
        </ul>

        <h2>When to seek immediate care</h2>
        <p><strong>Sudden, severe testicular pain with nausea and vomiting</strong> may be testicular torsion — a surgical emergency where care within the first few hours is critical. If you notice a new lump or swelling, see a doctor promptly.</p>

        <div class="note"><strong>Remember:</strong> Finding a lump does not automatically mean cancer, but prompt evaluation and ultrasound can clarify the cause and start treatment early if needed.</div>
      `
    },
    faq: {
      fa: [
        { q: 'هر چند وقت یک بار باید بیضه‌ها را معاینه کرد؟', a: 'یک بار در ماه، به‌ویژه در مردان ۱۵ تا ۳۵ سال، معمولاً کافی است. مهم‌تر از تعداد، آشنایی با حالت طبیعی خود و توجه به تغییرات جدید است.' },
        { q: 'آیا معاینه بیضه برای همه لازم است؟', a: 'معاینه ماهانه یک عادت سالم و کم‌هزینه است، اما در افرادی با سابقه بیضه نزول‌نکرده، سرطان بیضه در خانواده یا ناهنجاری‌های تکاملی اهمیت بیشتری دارد؛ درباره برنامه مناسب خود با پزشک مشورت کنید.' }
      ],
      en: [
        { q: 'How often should I check my testicles?', a: 'Once a month is usually enough, especially for men aged 15–35. Knowing what is normal for you and noticing new changes matters more than the exact schedule.' },
        { q: 'Is self-examination necessary for everyone?', a: 'Monthly self-examination is a simple, low-cost habit. It matters more if you have a history of undescended testis, family history of testicular cancer or developmental conditions — ask your doctor what is right for you.' }
      ]
    }
  }
];
