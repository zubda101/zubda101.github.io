// Original course content. Real companies, places and organisations are described from public facts as examples,
// not endorsements; survey figures are rounded. Sunrise Bakery is fictional, the course's running example.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, takeaways } from '../../helpers'

const W = 'embracing'
const P = 'dmemb'

const questions = [
  mcq(P, W, 1, 'transformation',
    L('How does “transformation” differ from “synergy” in this course?', 'كيف يختلف «التحوّل» عن «التآزر» في هذا المساق؟'),
    [L('In transformation the analog offering itself changes; in synergy digital and analog work side by side', 'في التحوّل يتغيّر العرض التناظري نفسه، أما في التآزر فيعمل الرقمي والتناظري جنبًا إلى جنب'), L('Transformation means the analog offering disappears', 'التحوّل يعني أن العرض التناظري يختفي'), L('There is no difference', 'لا فرق بينهما')], 0,
    L('A shop with a website is synergy. A house sale in which searching, viewing and signing all change shape is transformation.', 'المتجر الذي له موقع إلكتروني تآزر. أما بيع بيت تتغيّر فيه أشكال البحث والمعاينة والتوقيع كلها فهو تحوّل.')),
  mcq(P, W, 2, 'agent',
    L('Nearly all home buyers now search online, yet most still use an estate agent. How has the agent’s job changed?', 'يبحث جميع مشتري المنازل تقريبًا عبر الإنترنت اليوم، ومع ذلك ما زال معظمهم يستعين بوكيل عقاري. كيف تغيّر عمل الوكيل؟'),
    [L('From controlling information about homes to advising, guiding visits and negotiating', 'من التحكّم في المعلومات عن البيوت إلى النصح وتوجيه الزيارات والتفاوض'), L('Agents now only post photos online', 'صار الوكلاء ينشرون الصور عبر الإنترنت فقط'), L('Agents no longer meet buyers', 'لم يعد الوكلاء يلتقون المشترين')], 0,
    L('Listings are now public online. The agent’s value moved to the analog, human parts: judgement, trust, local knowledge and the deal.', 'صارت قوائم البيوت متاحة للجميع عبر الإنترنت، فانتقلت قيمة الوكيل إلى الأجزاء التناظرية الإنسانية: التقدير والثقة والمعرفة المحلية والصفقة.')),
  mcq(P, W, 3, 'embracing',
    L('What does it mean for an analog offering to transform by “embracing” the digital?', 'ماذا يعني أن يتحوّل عرض تناظري عبر «احتضان» الرقمي؟'),
    [L('It takes digital features into its own design, so it changes shape but stays a physical experience', 'أن يُدخل الميزات الرقمية في تصميمه نفسه، فيتغيّر شكله لكنه يبقى تجربة مادية'), L('It moves entirely online', 'أن ينتقل بالكامل إلى الإنترنت'), L('It refuses all digital tools', 'أن يرفض كل الأدوات الرقمية')], 0,
    L('Embracing keeps the core analog experience and rebuilds the rest around digital habits and tools.', 'الاحتضان يُبقي التجربة التناظرية الأساسية، ويعيد بناء الباقي حول العادات والأدوات الرقمية.')),
  mcq(P, W, 4, 'share-moment',
    L('A restaurant plans one striking dish and a corner with beautiful light for photos. Which embracing tip is it using?', 'مطعم يخطط لطبق لافت وركن بإضاءة جميلة للتصوير. أي نصيحة من نصائح الاحتضان يستخدم؟'),
    [L('Design for the share', 'صمّم من أجل المشاركة'), L('Let digital handle the dull parts', 'دع الرقمي يتولّى الأجزاء المملّة'), L('Measure what works', 'قِس ما ينجح')], 0,
    L('A moment designed to be photographed turns visitors’ phones into free advertising, which is visibility earned in person.', 'اللحظة المصمّمة لتُصوَّر تحوّل هواتف الزوار إلى إعلان مجاني، وهو ظهور يُكتسب حضوريًا.')),
  mcq(P, W, 5, 'dull-parts',
    L('A hotel lets guests check in on their phone and use it as a room key, so staff have time to talk about the city. Which tip is this?', 'فندق يتيح للنزلاء تسجيل الدخول بهواتفهم واستخدامها مفتاحًا للغرفة، فيجد الموظفون وقتًا للحديث عن المدينة. أي نصيحة هذه؟'),
    [L('Let digital handle the dull parts, so time in person is spent on what matters', 'دع الرقمي يتولّى الأجزاء المملّة، ليُصرف الوقت الحضوري على ما يهم'), L('Design for the share', 'صمّم من أجل المشاركة'), L('Keep everything on paper', 'أبقِ كل شيء على الورق')], 0,
    L('Queues and forms add no value. Moving them to a phone frees the human, analog part of the stay.', 'الطوابير والاستمارات لا تضيف قيمة، ونقلها إلى الهاتف يحرّر الجزء الإنساني التناظري من الإقامة.')),
  mcq(P, W, 6, 'reason-to-come',
    L('Why must an analog offering that embraces the digital keep “a reason to be there”?', 'لماذا يجب على العرض التناظري الذي يحتضن الرقمي أن يحتفظ بـ«سبب للحضور»؟'),
    [L('If a screen can give the same experience, people will stay home', 'لأنه إن كانت الشاشة تمنح التجربة نفسها فسيبقى الناس في بيوتهم'), L('Because digital tools are banned on site', 'لأن الأدوات الرقمية ممنوعة في المكان'), L('Because people dislike their phones', 'لأن الناس يكرهون هواتفهم')], 0,
    L('Embracing should make the visit better, not make it unnecessary. Touch, taste, people and surprise are reasons to come.', 'الاحتضان يجب أن يجعل الزيارة أفضل لا أن يجعلها غير ضرورية. اللمس والطعم والناس والمفاجأة أسباب للحضور.')),
  mcq(P, W, 7, 'ice-cream',
    L('Why is the Museum of Ice Cream a case of analog transformation by embracing?', 'لماذا يُعدّ «متحف الآيس كريم» حالة تحوّل تناظري عبر الاحتضان؟'),
    [L('It is a physical place with real ice cream, designed from the start to be photographed and shared', 'لأنه مكان مادي فيه آيس كريم حقيقي، صُمّم منذ البداية ليُصوَّر ويُشارَك'), L('It exists only as an app', 'لأنه موجود كتطبيق فقط'), L('It bans phones inside', 'لأنه يمنع الهواتف في الداخل')], 0,
    L('Each room is a backdrop for phones, yet the slide, the sprinkle pool and the tastings only work in person.', 'كل غرفة خلفية للهواتف، لكن الزلاقة وحوض الحلوى الملوّنة وجلسات التذوّق لا تنجح إلا حضوريًا.')),
  mcq(P, W, 8, 'free-ads',
    L('How did visitors help the Museum of Ice Cream grow?', 'كيف ساعد الزوار «متحف الآيس كريم» على النمو؟'),
    [L('Their photos and posts spread it on social media, like free advertising', 'صورهم ومنشوراتهم نشرته على مواقع التواصل كأنها إعلان مجاني'), L('They wrote its software', 'كتبوا برامجه'), L('They paid lower prices than expected', 'دفعوا أسعارًا أقل من المتوقع')], 0,
    L('This is democracy from unit 3 working for a physical place: every guest became a small publisher.', 'هذه هي الديمقراطية من الوحدة الثالثة تعمل لصالح مكان مادي: صار كل زائر ناشرًا صغيرًا.')),
  mcq(P, W, 9, 'novelty',
    L('What is the biggest risk for an experience built mainly for photos?', 'ما أكبر خطر يواجه تجربة بُنيت أساسًا من أجل الصور؟'),
    [L('Once people have the photo, they may not come back, and the novelty fades', 'بعد أن يحصل الناس على الصورة قد لا يعودون، وتخبو الجِدّة'), L('Phones may run out of storage', 'قد تمتلئ ذاكرة الهواتف'), L('Ice cream is too cheap', 'الآيس كريم رخيص جدًا')], 0,
    L('Repeat visits need something that changes or is worth doing again: new rooms, events, seasonal treats or parties.', 'الزيارات المتكررة تحتاج إلى شيء يتغيّر أو يستحق التكرار: غرف جديدة، أو فعاليات، أو حلويات موسمية، أو حفلات.')),
]

export const embracing: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 8,
  cover: cover(L('Unit 8', 'الوحدة 8'), L('Transformation through embracing', 'التحوّل عبر احتضان الرقمي'), L('≈ 35 min', '≈ 35 دقيقة')),
  sections: [
    section({
      id: 'what-transformation',
      lessons: ['what-transformation'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('When analog changes shape', 'حين يتغيّر شكل التناظري'),
      title: L('Transformation: when analog changes shape', 'التحوّل: حين يتغيّر شكل التناظري'),
      standfirst: L('The fourth pattern: the analog offering survives, but the digital revolution changes what it is.', 'النمط الرابع: يبقى العرض التناظري، لكن الثورة الرقمية تغيّر ماهيته.'),
      blocks: [
        objectives([
          L('What “analog transformation” means, and how it differs from synergy', 'ما معنى «التحوّل التناظري»، وكيف يختلف عن التآزر'),
          L('The two ways an analog offering can transform: embracing and distancing', 'الطريقان اللذان يتحوّل بهما العرض التناظري: الاحتضان والابتعاد'),
          L('How buying a home was transformed by embracing the digital', 'كيف تحوّل شراء البيوت باحتضان الرقمي'),
        ]),
        html(L(
          `<h3>The last of the four patterns</h3><p>Unit 1 described four ways the digital and analog worlds meet. In <strong>dominance</strong>, digital wins. In <strong>resistance</strong>, analog holds its ground. In <strong>synergy</strong>, the two work side by side and add up to more. The fourth pattern, which the last two units of this course explore, is <strong>transformation</strong>: analog products and services that survive the digital revolution but are changed by it in the process.</p><p>The difference from synergy is subtle but useful. In synergy, a shop opens a website or a bike gains a screen, and each part keeps its own shape. In transformation, the analog offering itself takes a new form. The visit, the class or the purchase is still physical, yet how it is designed, found, sold and remembered has changed because of the digital world around it.</p><p>An analog offering can transform in two opposite directions. It can <strong>embrace</strong> the digital, taking digital habits and tools into its own design. Or it can <strong>distance</strong> itself from the digital, redefining itself as a place or product that offers an escape from screens. This unit looks at embracing; the next looks at distancing.</p>`,
          `<h3>آخر الأنماط الأربعة</h3><p>وصفت الوحدة الأولى أربع طرق يلتقي بها العالمان الرقمي والتناظري (<span lang="en">Analog</span>). في <strong>الهيمنة</strong> (<span lang="en">Dominance</span>) ينتصر الرقمي. وفي <strong>المقاومة</strong> (<span lang="en">Resistance</span>) يصمد التناظري. وفي <strong>التآزر</strong> (<span lang="en">Synergy</span>) يعمل الاثنان جنبًا إلى جنب ويحقّقان معًا أكثر. أما النمط الرابع، الذي تتناوله الوحدتان الأخيرتان من هذا المساق، فهو <strong>التحوّل</strong> (<span lang="en">Transformation</span>): منتجات وخدمات تناظرية تنجو من الثورة الرقمية لكنها تتغيّر بفعلها في أثناء ذلك.</p><p>الفرق عن التآزر دقيق لكنه مفيد. ففي التآزر يفتح متجرٌ موقعًا إلكترونيًا أو تكتسب دراجةٌ شاشة، ويحتفظ كل جزء بشكله. أما في التحوّل فيتخذ العرض التناظري نفسه شكلًا جديدًا. الزيارة أو الدرس أو الشراء ما زال ماديًا، لكن طريقة تصميمه واكتشافه وبيعه وتذكّره تغيّرت بسبب العالم الرقمي المحيط به.</p><p>ويستطيع العرض التناظري أن يتحوّل في اتجاهين متعاكسين. فقد <strong>يحتضن</strong> الرقمي، فيُدخل العادات والأدوات الرقمية في تصميمه. وقد <strong>يبتعد</strong> عن الرقمي، فيعيد تعريف نفسه مكانًا أو منتجًا يمنح مهربًا من الشاشات. تتناول هذه الوحدة الاحتضان، والوحدة التالية الابتعاد (<span lang="en">Distancing</span>).</p>`,
        )),
        exercise('dmemb-q001'),
        html(L(
          `<h3>A home is still bought in person</h3><p>Buying a home is one of the most analog decisions people make. You walk through the rooms, check the light at different hours, listen for traffic, meet the neighbours and sign contracts worth years of income. Nobody buys a home from a thumbnail. Yet the way homes are bought has been transformed.</p><p>In the United States, surveys by the National Association of Realtors find that nearly all buyers use the internet in their search, and many start there, scrolling listings with dozens of photos, floor plans, prices of nearby sales and often a 3D walk-through. Viewings can be booked online, documents signed electronically and questions answered by video call; during the pandemic in 2020, many first viewings moved to video. Yet the same surveys find that close to nine in ten buyers still use an estate agent.</p>`,
          `<h3>البيت ما زال يُشترى حضوريًا</h3><p>شراء بيت من أكثر القرارات التي يتخذها الناس طابعًا تناظريًا. تمشي في الغرف، وتتفقد الإضاءة في ساعات مختلفة، وتصغي إلى ضجيج الشارع، وتلتقي الجيران، وتوقّع عقودًا تساوي دخل سنوات. لا أحد يشتري بيتًا من صورة مصغّرة. ومع ذلك تحوّلت طريقة شراء البيوت.</p><p>ففي الولايات المتحدة تجد استطلاعات الرابطة الوطنية للوسطاء العقاريين أن جميع المشترين تقريبًا يستخدمون الإنترنت في بحثهم، وكثيرون يبدؤون منه، فيتصفحون قوائم فيها عشرات الصور ومخططات الطوابق وأسعار البيوت المبيعة في الجوار، وغالبًا جولة ثلاثية الأبعاد. ويمكن حجز المعاينات عبر الإنترنت، وتوقيع الوثائق إلكترونيًا، والإجابة عن الأسئلة باتصال فيديو، وفي أثناء الجائحة عام 2020 انتقلت معاينات أولى كثيرة إلى الفيديو. ومع ذلك تجد الاستطلاعات نفسها أن قرابة تسعة من كل عشرة مشترين ما زالوا يستعينون بوكيل عقاري.</p>`,
        )),
        html(L(
          `<h3>The agent, transformed</h3><p>What changed is the agent’s job. Before the internet, agents controlled information: they held the listings, and buyers depended on them to learn what was for sale. Now that information is public, the agent’s value has moved to the parts that remain analog and human: judging a fair price, knowing a neighbourhood’s schools and streets, spotting a damp wall during a visit, calming nerves and negotiating the deal. Agents who embrace the digital also use it themselves, with professional photos, video tours, online reviews from past clients and quick replies by message. The service is still a person helping a person in a physical place, but almost every step around that core has been rebuilt with digital tools. That is transformation by embracing.</p>`,
          `<h3>الوكيل بعد التحوّل</h3><p>ما تغيّر هو عمل الوكيل. قبل الإنترنت كان الوكلاء يتحكّمون في المعلومات: يملكون قوائم البيوت المعروضة، ويعتمد عليهم المشترون لمعرفة ما يُباع. أما الآن وقد صارت المعلومات متاحة للجميع، فقد انتقلت قيمة الوكيل إلى الأجزاء التي بقيت تناظرية وإنسانية: تقدير السعر العادل، ومعرفة مدارس الحي وشوارعه، وملاحظة جدار رطب أثناء الزيارة، وتهدئة القلق، والتفاوض على الصفقة. والوكلاء الذين يحتضنون الرقمي يستخدمونه بأنفسهم أيضًا، بصور احترافية، وجولات بالفيديو، ومراجعات عملاء سابقين على الإنترنت، وردود سريعة بالرسائل. ما زالت الخدمة إنسانًا يساعد إنسانًا في مكان مادي، لكن كل خطوة تقريبًا حول هذا الجوهر أُعيد بناؤها بأدوات رقمية. وهذا هو التحوّل عبر الاحتضان.</p>`,
        )),
        exercise('dmemb-q002'),
        exercise('dmemb-q003'),
        box('example', L('Sunrise Bakery: what has already changed?', 'مخبز الشروق: ما الذي تغيّر أصلًا؟'), L(
          `<p>The bakery is still a warm room with ovens, but look at a wedding cake order. The couple find the bakery through photos online, book a tasting by message, approve the design from a sketch sent to their phones and pay a deposit by link. The tasting and the cake itself are as analog as ever. Everything around them has been transformed, mostly without anyone deciding it should be.</p>`,
          `<p>ما زال المخبز غرفة دافئة فيها أفران، لكن انظر إلى طلب كعكة عرس. يجد العروسان المخبز عبر صور على الإنترنت، ويحجزان جلسة تذوّق برسالة، ويوافقان على التصميم من رسم يصل إلى هاتفيهما، ويدفعان العربون عبر رابط. جلسة التذوّق والكعكة نفسها تناظريتان كما كانتا دائمًا. أما كل ما حولهما فقد تحوّل، غالبًا دون أن يقرّر أحد ذلك.</p>`,
        )),
        takeaways([
          L('Transformation: the analog offering survives, but the digital world changes its shape.', 'التحوّل: يبقى العرض التناظري، لكن العالم الرقمي يغيّر شكله.'),
          L('An analog offering can transform by embracing the digital or by distancing itself from it.', 'يستطيع العرض التناظري أن يتحوّل باحتضان الرقمي أو بالابتعاد عنه.'),
          L('Home buying embraced the digital: search moved online, and the agent’s value moved to the human parts.', 'احتضن شراء البيوت الرقمي: انتقل البحث إلى الإنترنت، وانتقلت قيمة الوكيل إلى الأجزاء الإنسانية.'),
        ]),
      ],
    }),

    section({
      id: 'embracing-tips',
      lessons: ['embracing-tips'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Designing for the screen', 'التصميم من أجل الشاشة'),
      title: L('Embracing: designing for the camera and the screen', 'الاحتضان: التصميم من أجل الكاميرا والشاشة'),
      standfirst: L('Experiences that people want to share, and four tips for embracing the digital without losing the visit.', 'تجارب يرغب الناس في مشاركتها، وأربع نصائح لاحتضان الرقمي دون خسارة الزيارة.'),
      blocks: [
        objectives([
          L('Why many physical experiences are now designed to be shared', 'لماذا تُصمَّم تجارب مادية كثيرة اليوم لتُشارَك'),
          L('Four tips for analog offerings that embrace the digital', 'أربع نصائح للعروض التناظرية التي تحتضن الرقمي'),
          L('The trap of embracing so much that the visit becomes unnecessary', 'فخ الاحتضان المفرط الذي يجعل الزيارة غير ضرورية'),
        ]),
        html(L(
          `<h3>Experiences made to be shared</h3><p>In 1998 two consultants, Joseph Pine and James Gilmore, argued in the Harvard Business Review that rich economies were entering an <strong>experience economy</strong>: people would pay more for memorable experiences than for goods or services alone. Smartphones and social media gave that idea a new twist. Today an experience is often remembered, and advertised, through the photos people take of it.</p><p>Many physical businesses have embraced this. Restaurants plan their lighting, tableware and one signature dish with cameras in mind. Hotels design lobbies and rooftop views that guests will post. Shops build a wall, a mirror or a window display meant for selfies. Concerts and sports venues add big screens and special moments that look good on a phone. None of these businesses has moved online; they have changed their physical design because their visitors carry cameras and an audience in their pockets.</p>`,
          `<h3>تجارب صُنعت لتُشارَك</h3><p>في عام 1998 رأى مستشاران، جوزيف باين وجيمس غيلمور، في مجلة هارفارد بزنس ريفيو أن الاقتصادات الغنية تدخل <strong>اقتصاد التجربة</strong> (<span lang="en">Experience Economy</span>): سيدفع الناس أكثر مقابل تجارب لا تُنسى مما يدفعونه مقابل السلع أو الخدمات وحدها. ثم منحت الهواتف الذكية ومواقع التواصل هذه الفكرة منعطفًا جديدًا. فالتجربة اليوم كثيرًا ما تُتذكَّر، ويُعلَن عنها، عبر الصور التي يلتقطها الناس لها.</p><p>وقد احتضنت مشاريع مادية كثيرة ذلك. فالمطاعم تخطط إضاءتها وأوانيها وطبقًا مميزًا واحدًا والكاميرات في بالها. والفنادق تصمّم ردهات وإطلالات على الأسطح سينشرها النزلاء. والمتاجر تبني جدارًا أو مرآة أو واجهة عرض مقصودة للصور الذاتية. والحفلات والملاعب تضيف شاشات كبيرة ولحظات خاصة تبدو جميلة على الهاتف. لم ينتقل أي من هذه المشاريع إلى الإنترنت، بل غيّرت تصميمها المادي لأن زوارها يحملون في جيوبهم كاميرات وجمهورًا.</p>`,
        )),
        exercise('dmemb-q004'),
        html(L(
          `<h3>Four tips for embracing</h3><ol><li><strong>Design for the share.</strong> Give people one moment worth photographing: a signature dish, a striking corner, a ritual at the door. Make it easy to tag you, and say clearly whether photos are welcome. Visitors’ posts are the visibility of unit 2 and the democracy of unit 3, earned in person.</li><li><strong>Let digital handle the dull parts.</strong> Booking, queuing, paying, forms and reminders add little joy. Move them to the phone so that time on site goes to what people came for. Many hotels now let guests check in on their phones and use them as room keys, which frees staff to talk about the city instead of typing passport numbers.</li><li><strong>Keep a reason to be there.</strong> Embrace the digital so that the visit gets better, not so that it becomes unnecessary. If a livestream or a photo gives people the same experience, they will stay home. Touch, taste, smell, crowds and surprise are the reasons to come.</li><li><strong>Measure what works.</strong> Digital traces, such as bookings, tags, reviews and questions, show which parts of a physical experience people value. Use them to improve the place, while respecting privacy.</li></ol>`,
          `<h3>أربع نصائح للاحتضان</h3><ol><li><strong>صمّم من أجل المشاركة.</strong> امنح الناس لحظة واحدة تستحق التصوير: طبقًا مميزًا، أو ركنًا لافتًا، أو طقسًا عند الباب. وسهّل عليهم الإشارة إليك، وقل بوضوح هل التصوير مرحّب به. منشورات الزوار هي الظهور (<span lang="en">Visibility</span>) الذي تناولته الوحدة الثانية والديمقراطية (<span lang="en">Democracy</span>) التي تناولتها الوحدة الثالثة، مكتسبين حضوريًا.</li><li><strong>دع الرقمي يتولّى الأجزاء المملّة.</strong> الحجز والانتظار والدفع والاستمارات والتذكيرات لا تضيف كثيرًا من المتعة. انقلها إلى الهاتف ليُصرف الوقت في المكان على ما جاء الناس من أجله. فكثير من الفنادق يتيح اليوم للنزلاء تسجيل الدخول بهواتفهم واستخدامها مفتاحًا للغرفة، فيتفرّغ الموظفون للحديث عن المدينة بدل كتابة أرقام جوازات السفر.</li><li><strong>احتفظ بسبب للحضور.</strong> احتضن الرقمي لتصير الزيارة أفضل، لا لتصير غير ضرورية. فإن منح البثُّ المباشر أو الصورةُ الناسَ التجربة نفسها فسيبقون في بيوتهم. اللمس والطعم والرائحة والحشود والمفاجأة هي أسباب الحضور.</li><li><strong>قِس ما ينجح.</strong> الآثار الرقمية، كالحجوزات والإشارات والمراجعات والأسئلة، تُظهر أي أجزاء التجربة المادية يقدّرها الناس. استخدمها لتحسين المكان مع احترام الخصوصية.</li></ol>`,
        )),
        exercise('dmemb-q005'),
        html(L(
          `<h3>The trap: embracing too far</h3><p>Embracing has a limit. A museum that puts its whole collection online in high resolution may find fewer reasons for people to visit, unless the building offers something more: the scale of a painting, a guided talk, a café, a children’s workshop. A concert streamed free in perfect quality competes with its own tickets. A restaurant designed only for photos may draw one visit per person and no regulars.</p><p>The best examples of embracing use the digital to bring people <em>to</em> the physical experience and to make it smoother, while keeping its heart analog. A useful question before any digital change is: after this change, what will people still get only by coming here? If the answer becomes “nothing”, the offering has slipped from transformation into digital dominance, and it will compete against cheaper, purely digital rivals.</p>`,
          `<h3>الفخ: احتضان مفرط</h3><p>للاحتضان حدّ. فالمتحف الذي يضع مجموعته كلها على الإنترنت بدقة عالية قد يجد أن أسباب زيارته تقلّ، ما لم يقدّم المبنى شيئًا إضافيًا: الحجم الحقيقي للوحة، أو جولة بمرشد، أو مقهى، أو ورشة للأطفال. والحفل الذي يُبثّ مجانًا بجودة ممتازة ينافس تذاكره هو. والمطعم المصمّم للصور فقط قد يجذب زيارة واحدة من كل شخص ولا زبائن دائمين.</p><p>أفضل أمثلة الاحتضان تستخدم الرقمي لتقود الناس <em>إلى</em> التجربة المادية ولتجعلها أسلس، مع الإبقاء على قلبها تناظريًا. وسؤال مفيد قبل أي تغيير رقمي: بعد هذا التغيير، ما الذي سيظل الناس يحصلون عليه فقط بالمجيء إلى هنا؟ فإن صار الجواب «لا شيء» فقد انزلق العرض من التحوّل (<span lang="en">Transformation</span>) إلى الهيمنة الرقمية (<span lang="en">Digital Dominance</span>)، وسيتنافس مع منافسين رقميين بحتين أرخص منه.</p>`,
        )),
        exercise('dmemb-q006'),
        box('example', L('Sunrise Bakery: the four tips', 'مخبز الشروق: النصائح الأربع'), L(
          `<p><strong>Share:</strong> the cooling rack of croissants by the window at 7 am, the moment every passer-by photographs. <strong>Dull parts:</strong> cake orders and deposits online, so the counter is for chatting and tasting. <strong>Reason to come:</strong> some breads are sold only warm, only in the shop, only before ten. <strong>Measure:</strong> the owner checks which posts lead to orders and which questions customers ask most, and adjusts the menu.</p>`,
          `<p><strong>المشاركة:</strong> رف الكرواسون الذي يبرد عند النافذة في السابعة صباحًا، اللحظة التي يصوّرها كل مارّ. <strong>الأجزاء المملّة:</strong> طلبات الكعك والعربون عبر الإنترنت، لتبقى المنضدة للحديث والتذوّق. <strong>سبب الحضور:</strong> بعض الخبز لا يُباع إلا دافئًا، وفي المحل فقط، وقبل العاشرة فقط. <strong>القياس:</strong> يتابع صاحب المخبز أي المنشورات تجلب طلبات وأي الأسئلة يطرحها الزبائن أكثر، ويعدّل القائمة.</p>`,
        )),
        takeaways([
          L('In the experience economy, physical places are often designed to be photographed and shared.', 'في اقتصاد التجربة كثيرًا ما تُصمَّم الأماكن المادية لتُصوَّر وتُشارَك.'),
          L('Design for the share, let digital handle the dull parts, keep a reason to be there, measure what works.', 'صمّم من أجل المشاركة، ودع الرقمي يتولّى الأجزاء المملّة، واحتفظ بسبب للحضور، وقِس ما ينجح.'),
          L('Embrace the digital to bring people to the experience, not to make the visit unnecessary.', 'احتضن الرقمي لتقود الناس إلى التجربة، لا لتجعل الزيارة غير ضرورية.'),
        ]),
      ],
    }),

    section({
      id: 'ice-cream',
      lessons: ['ice-cream'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Case study: Museum of Ice Cream', 'حالة دراسية: متحف الآيس كريم'),
      title: L('Case study: the Museum of Ice Cream', 'حالة دراسية: متحف الآيس كريم'),
      standfirst: L('A pink pop-up in New York that sold out in days, and what it shows about embracing the digital.', 'متجر مؤقت وردي في نيويورك نفدت تذاكره في أيام، وماذا يُظهر عن احتضان الرقمي.'),
      blocks: [
        objectives([
          L('How the Museum of Ice Cream began and grew', 'كيف بدأ «متحف الآيس كريم» وكيف نما'),
          L('Why it is a case of analog transformation by embracing', 'لماذا هو حالة تحوّل تناظري عبر الاحتضان'),
          L('The strengths and risks of experiences built for photos', 'نقاط القوة والمخاطر في التجارب المبنية من أجل الصور'),
        ]),
        html(L(
          `<h3>A museum you can swim in</h3><p>In the summer of 2016, a pop-up called the Museum of Ice Cream opened in New York’s Meatpacking District. It was created by Maryellis Bunn, then in her mid-twenties, and Manish Vora. It was not a museum in the usual sense. There were no glass cases or long labels. Instead there were rooms painted in shades of pink, giant sculptures of ice-cream treats, a swing, tastings at almost every turn and its most famous room: a “pool” filled with millions of colourful plastic sprinkles that visitors could jump into.</p><p>Tickets, at about $18, sold out within days of going on sale, and a long waiting list formed. Over the next years the museum toured as pop-ups in Los Angeles, San Francisco and Miami, and in 2019 it opened a permanent home in SoHo, New York, with a three-storey slide. Locations in other cities, including Singapore and Chicago, followed. In 2019 it was reported that investors had valued the company at around $200 million.</p>`,
          `<h3>متحف يمكنك أن تسبح فيه</h3><p>في صيف عام 2016 افتُتح في حي Meatpacking في نيويورك معرض مؤقت اسمه «متحف الآيس كريم». أنشأته ماريليس بن، وكانت في منتصف العشرينيات من عمرها، مع مانيش فورا. لم يكن متحفًا بالمعنى المعتاد. فلا خزائن زجاجية ولا بطاقات شرح طويلة. بل غرف مطلية بدرجات من الوردي، ومجسّمات ضخمة لحلويات الآيس كريم، وأرجوحة، وتذوّق في كل منعطف تقريبًا، وأشهر غرفه: «مسبح» مملوء بملايين من قطع الحلوى الملوّنة البلاستيكية يقفز فيها الزوار.</p><p>نفدت التذاكر، بنحو 18 دولارًا للتذكرة، خلال أيام من طرحها، وتكوّنت قائمة انتظار طويلة. وفي السنوات التالية تنقّل المتحف معارضَ مؤقتة في لوس أنجلوس وسان فرانسيسكو وميامي، وفي عام 2019 افتتح مقرًا دائمًا في حي SoHo في نيويورك، فيه زلاقة بارتفاع ثلاثة طوابق. ثم تبعته مواقع في مدن أخرى، منها سنغافورة وشيكاغو. وفي عام 2019 أفادت تقارير بأن مستثمرين قدّروا قيمة الشركة بنحو 200 مليون دولار.</p>`,
        )),
        exercise('dmemb-q007'),
        html(L(
          `<h3>Built for the phone, enjoyed in person</h3><p>The Museum of Ice Cream is a clear case of analog transformation by embracing. Everything about it is physical: you walk through it, slide down it, jump into the sprinkles and eat real ice cream. Yet it was designed from the start for a world of smartphones. Each room works as a backdrop, with bold colours, even lighting and space to pose. Visitors photographed themselves and posted the pictures, and their friends wanted to go too.</p><p>In the language of this course, the museum used the digital benefits of <strong>visibility</strong> and the <strong>democracy</strong> of unit 3, where every guest is a small publisher, to sell analog benefits: <strong>tangibility</strong>, <strong>sociability</strong> and plenty of <strong>excitability</strong>. Its marketing was largely done by its visitors. It also helped start a wave of similar “Instagram museums” and pop-up experiences built around colour and photos.</p>`,
          `<h3>صُمّم للهاتف، ويُستمتع به حضوريًا</h3><p>«متحف الآيس كريم» حالة واضحة من التحوّل (<span lang="en">Transformation</span>) التناظري (<span lang="en">Analog</span>) عبر الاحتضان. فكل ما فيه مادي: تمشي في أرجائه، وتنزلق على زلاقته، وتقفز في قطع الحلوى، وتأكل آيس كريم حقيقيًا. لكنه صُمّم منذ البداية لعالم الهواتف الذكية. فكل غرفة تصلح خلفية للصور، بألوان جريئة وإضاءة متساوية ومساحة لاتخاذ الوضعيات. صوّر الزوار أنفسهم ونشروا الصور، فأراد أصدقاؤهم الذهاب أيضًا.</p><p>وبلغة هذا المساق، استخدم المتحف الميزة الرقمية <strong>الظهور</strong> (<span lang="en">Visibility</span>) و<strong>الديمقراطية</strong> (<span lang="en">Democracy</span>) التي تناولتها الوحدة الثالثة، حيث كل ضيف ناشر صغير، ليبيع ميزات تناظرية: <strong>الملموسية</strong> (<span lang="en">Tangibility</span>) و<strong>الأُنس الاجتماعي</strong> (<span lang="en">Sociability</span>) وكثيرًا من <strong>الإثارة</strong> (<span lang="en">Excitability</span>). وقد تولّى زواره جزءًا كبيرًا من تسويقه. وساعد أيضًا في إطلاق موجة من «متاحف إنستغرام» المشابهة والتجارب المؤقتة المبنية حول الألوان والصور.</p>`,
        )),
        exercise('dmemb-q008'),
        html(L(
          `<h3>Strengths and risks</h3><p>The strengths are plain. Visitors advertise for free. Pop-ups create urgency, because the experience will soon be gone. And the business sells something a screen cannot: being there. But critics called such places “selfie factories”, and the model has risks. Once you have the photo, why go back? Novelty fades, and copies appear quickly. Running large physical spaces is expensive, and when the pandemic closed venues in 2020, experiences that depend on crowds suffered.</p><p>The museum’s answer has been to give people reasons to return and to come in groups: new and seasonal rooms, birthday parties, school trips, events and treats sold on site and in shops. That is the lesson for any business that embraces the digital: the photo brings the first visit, but only the physical experience can bring the second.</p>`,
          `<h3>نقاط القوة والمخاطر</h3><p>نقاط القوة واضحة. الزوار يُعلنون مجانًا. والمعارض المؤقتة تصنع إحساسًا بالعجلة، لأن التجربة ستختفي قريبًا. والمشروع يبيع شيئًا لا تستطيعه الشاشة: أن تكون هناك. لكن النقاد سمّوا هذه الأماكن «مصانع الصور الذاتية»، وللنموذج مخاطره. فبعد أن تحصل على الصورة، لماذا تعود؟ الجِدّة تخبو، والنسخ المقلّدة تظهر بسرعة. وتشغيل مساحات مادية كبيرة مكلف، وحين أغلقت الجائحة الأماكن عام 2020 عانت التجارب التي تعتمد على الحشود.</p><p>وكان ردّ المتحف أن يمنح الناس أسبابًا للعودة والمجيء في مجموعات: غرف جديدة وموسمية، وحفلات أعياد ميلاد، ورحلات مدرسية، وفعاليات، وحلويات تُباع في المكان وفي المتاجر. وهذا هو الدرس لأي مشروع يحتضن الرقمي: الصورة تجلب الزيارة الأولى، لكن التجربة المادية وحدها تستطيع أن تجلب الثانية.</p>`,
        )),
        exercise('dmemb-q009'),
        box('analogy', L('Think about the case', 'فكّر في الحالة'), L(
          `<p><strong>1.</strong> Is the Museum of Ice Cream really a museum? Does the name matter to its customers? <strong>2.</strong> Which analog benefits does it sell, and which digital benefits does it use to sell them? <strong>3.</strong> Think of a café, shop or attraction near you that is clearly designed to be photographed. Would you go back a second time? What would make you?</p>`,
          `<p><strong>1.</strong> هل «متحف الآيس كريم» متحف حقًا؟ وهل يهمّ الاسم عملاءه؟ <strong>2.</strong> أي ميزات تناظرية يبيعها، وأي ميزات رقمية يستخدمها لبيعها؟ <strong>3.</strong> فكّر في مقهى أو متجر أو معلم قريب منك صُمّم بوضوح ليُصوَّر. هل ستعود إليه مرة ثانية؟ وما الذي قد يدفعك إلى ذلك؟</p>`,
        )),
        box('example', L('Sunrise Bakery: a first visit and a second', 'مخبز الشروق: زيارة أولى وثانية'), L(
          `<p>A pink “sprinkle wall” would bring a burst of photos, but would those visitors return? The bakery chooses a quieter version: a seasonal window display made from real cakes and breads, changed every month. People photograph it, and the changing display gives them a reason to walk past again and come in.</p>`,
          `<p>قد يجلب «جدار الحلوى الملوّنة» الوردي موجة من الصور، لكن هل سيعود هؤلاء الزوار؟ يختار المخبز نسخة أهدأ: واجهة عرض موسمية مصنوعة من كعك وخبز حقيقيين، تتغيّر كل شهر. يصوّرها الناس، والواجهة المتغيّرة تمنحهم سببًا للمرور مرة أخرى والدخول.</p>`,
        )),
        takeaways([
          L('The Museum of Ice Cream is a physical experience designed from the start to be photographed and shared.', '«متحف الآيس كريم» تجربة مادية صُمّمت منذ البداية لتُصوَّر وتُشارَك.'),
          L('It used digital visibility and visitors’ posts to sell tangibility, sociability and excitement.', 'استخدم الظهور الرقمي ومنشورات الزوار ليبيع الملموسية والأُنس الاجتماعي والإثارة.'),
          L('Photos bring the first visit; only the physical experience brings people back.', 'الصور تجلب الزيارة الأولى، والتجربة المادية وحدها تُعيد الناس.'),
        ]),
      ],
    }),
  ],
  questions,
}
