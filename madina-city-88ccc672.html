<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0e0b07">
<title>مدينة العلم — النسخة اللي بتتلعب</title>
<link rel="stylesheet" href="assets/app.css">
<link rel="icon" href="data:,">

</head>
<body data-screen="city">
<header class="topbar" id="topbar">
  <div class="tb-row">
    <button class="menubtn" id="menuBtn" aria-label="الإعدادات والبيانات" title="الإعدادات والبيانات"><i></i><i></i><i></i></button>
    <div class="vital blood" id="hpBar" title="التركيز — نسبة مئوية ٠٪ لـ ١٠٠٪">
      <canvas class="v-ico" id="hpIco"></canvas>
      <span class="v-val" id="hpVal">—</span>
      <span class="v-track"><i id="hpFill" style="width:100%"></i></span>
    </div>
    <div class="vital energy" id="enBar" title="طاقة">
      <canvas class="v-ico" id="enIco"></canvas>
      <span class="v-val" id="enVal">—</span>
      <span class="v-next" id="enNext">+١</span>
      <span class="v-track"><i id="enFill" style="width:60%"></i></span>
    </div>
    <button class="tb-av" id="tbAv" type="button" aria-label="حسابك" title="حسابك"><canvas id="tbAvCv" width="32" height="32"></canvas></button>
    <div class="avmenu" id="avMenu">
      <button type="button" id="avLogin">دخول الطالب</button>
      <button type="button" id="avLogout" hidden>خروج من حساب الطالب</button>
      <button type="button" id="avMenuSet">الإعدادات والبيانات</button>
    </div>
    <div class="tb-chips" id="tbChips"></div>
  </div>
</header>
<!-- ==================== ١. شاشة المدينة ==================== -->
<div id="app" class="screen on">
  <div class="top">
    <div class="tasks" id="tasks"></div>
  </div>

  <div class="stage" id="stage">
    <canvas id="scene"></canvas>
    <div class="doc-tip" id="docTip">وثيقة · دوس عليها</div>
    <div class="zoombar">
      <button id="zin" aria-label="تكبير">+</button>
      <button id="zout" aria-label="تصغير">−</button>
    </div>
    <button class="farmbtn" id="farmBtn" type="button" aria-label="الأرض الزراعية">
      <span class="fbico"></span><b>الأرض الزراعية</b><i class="fbdot" id="farmDot"></i>
    </button>
  </div>

</div>

<!-- ==================== الأرض الزراعية ==================== -->
<div id="farmScreen" class="screen">
  <div class="mtop">
    <div class="mtitle" id="fmTitle">الأرض الزراعية<small>٣ أحواض · محصولك بينمو بالوقت</small></div>
  </div>
  <div class="scroll" id="fmScroll">
    <div class="panel" id="fmSummary"></div>
    <div class="plots" id="fmPlots"></div>
    <div class="panel" id="fmTips"></div>
    <div class="panel" id="fmSeason"></div>
  </div>
</div>

<!-- ==================== ٢. شاشة الخريطة ==================== -->
<!-- ==================== ٣. شاشة العالم ==================== -->
<div id="worldScreen" class="screen">
  <div class="mtop">
    <div class="mtitle" id="wTitle">—</div>
  </div>
  <div class="scroll" id="wScroll">
    <div class="panel scholar">
      <canvas id="scholarAv" width="24" height="24"></canvas>
      <div class="sinfo">
        <div class="sname" id="wScholar">—</div>
        <div class="srole" id="wRole">—</div>
      </div>
      <span class="st" id="wState" style="font-size:9px;padding:2px 7px;border-radius:7px;border:1px solid #8a5a22;color:#c98a4b;font-weight:400">—</span>
    </div>
    <div class="panel" id="wReqs">
      <div class="row"><span class="hlabel">وثائقه المطلوبة</span><span class="counter" id="wDocs">—</span></div>
      <div class="pips" id="wPips" style="margin-top:5px"></div>
      <div class="row" style="margin-top:7px"><span class="hlabel">عدّاد الإجابات</span><span class="counter" id="wCounter">—</span></div>
    </div>
    <div id="wQArea"></div>
    <div id="wAction"><button class="btn block" id="worldBtn" hidden>سافر</button></div>
  </div>
</div>

<!-- ==================== أوراق ==================== -->
<div class="sheet" id="cropSheet"><div class="box" id="cropBox"></div></div>
<div class="sheet" id="qShortSheet"><div class="box" id="qBox"></div></div>
<div class="sheet" id="docSheet">
  <div class="box">
    <div class="doc-head">
      <span class="doc-kind" id="docKind">وثيقة عادية</span>
      <span class="doc-lesson" id="docLesson">الدرس الأول</span>
    </div>
    <div class="doc-title" id="docTitle">—</div>
    <div class="doc-body" id="docBody"></div>
    <div class="doc-foot">
      <span class="cost-note" id="docCost">فتح الوثيقة مجاني — مفيش دم ومفيش طاقة على الأسئلة</span>
      <button class="btn" id="docStart">ابدأ الأسئلة</button>
    </div>
  </div>
</div>

<div class="sheet" id="qSheet">
  <div class="box">
    <div class="q-progress">
      <span class="q-num" id="qNum">سؤال</span>
      <div class="dots" id="qDots"></div>
    </div>
    <div class="q-text" id="qText">—</div>
    <div id="qOpts"></div>
    <div class="feedback hidden" id="qFb"></div>
    <button class="btn block hidden" id="qNext" style="margin-top:10px">السؤال اللي بعده</button>
  </div>
</div>

<div class="sheet" id="cardSheet">
  <div class="box reveal">
    <div class="lbl" id="cardLead">الختم أدّى كارت</div>
    <div class="bigcard" id="bigCard">
      <div class="holo"><i class="h1"></i><i class="h2"></i></div>
      <div class="fam">—</div><div class="nm">—</div><div class="tier">—</div><div class="desc">—</div><div class="eff">—</div>
    </div>
    <button class="btn block" id="cardTake">ضيفه للحقيبة</button>
  </div>
</div>

<div class="sheet" id="useSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind" id="useFam">الأرض</span><span class="doc-lesson">من الحقيبة</span></div>
    <div class="doc-title" id="useName">قطعة أرض</div>
    <div class="doc-body" id="useBody" style="font-size:12.5px"></div>
    <div class="doc-foot">
      <span class="cost-note">مفيش تكلفة. الكارت بيختفي بعد الاستخدام.</span>
      <button class="btn" id="useGo">استخدم</button>
    </div>
  </div>
</div>

<div class="sheet" id="wdSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind">انسحاب</span><span class="doc-lesson">المزاد · الجولة الحالية</span></div>
    <div class="doc-title">تنسحب من الجولة؟</div>
    <div class="doc-body" id="wdBody" style="font-size:12.5px">—</div>
    <div class="ygobtns" style="gap:8px;margin-top:12px">
      <button class="ygobtn buy" id="wdYes" style="padding:9px 0;font-size:11px">أيوة، انسحب</button>
      <button class="ygobtn" id="wdNo" style="padding:9px 0;font-size:11px">لأ، كمل</button>
    </div>
    <div class="cost-note" id="wdNote" style="margin-top:8px;text-align:center">—</div>
  </div>
</div>

<!-- ==================== ٦. شاشة الحقيبة ==================== -->
<div id="bagScreen" class="screen">
  <div class="mtop banner">
    <div class="mtitle">الحقيبة<div class="cntrow" id="bagCount"><span class="cnt c-cards off"><i>مفيش كروت</i></span><span class="cnt c-docs off"><i>مفيش وثائق</i></span></div></div>
    <span class="tasks" style="border:none;background:none;padding:0"><span class="att" id="bagGold">ذهب <b>—</b></span></span>
  </div>
  <div class="scroll" id="bagScroll" style="padding-top:6px">
    <div class="tabs">
      <button class="tab on" id="tabCards">الكروت</button>
      <button class="tab" id="tabDocs">الوثائق</button>
      <button class="tab" id="tabColl">المجموعة</button>
    </div>
    <div id="bagBody"></div>
    <div class="cost-note" id="bagNote" style="text-align:center;padding:2px 6px 4px">الكارت هو المورد: بتستخدمه فيضاف للمدينة.</div>
  </div>
</div>

<!-- ==================== ٧. شاشة تحدي ==================== -->
<div id="tahaddiScreen" class="screen">
  <div class="mtop banner">
    <div class="mtitle">تحدي<small id="tahSub">الخريطة · أصدقاء · وحوش</small></div>
  </div>

  <div class="ttabs" id="tahTabs">
    <button class="ttab on" data-ttab="map">الخريطة</button>
    <button class="ttab" data-ttab="friends">تحدي الأصدقاء</button>
    <button class="ttab" data-ttab="beasts">تحدي الوحوش</button>
  </div>

  <div class="tahpanel on" id="tahMap">
    <div class="tlstrip" id="tlStrip"></div>
    <div class="mstats">
        <div class="mpanel">
          <div class="row2"><span>المدينة الحالية</span></div>
          <div class="big" id="mCurrent">—</div>
          <div class="sub" id="mCurrentSub">—</div>
        </div>
        <div class="mpanel">
          <div class="row2"><span>المدن المفتوحة</span><b style="color:#f6dfa4" id="mOpen">—</b></div>
          <div class="prog"><i id="mProg" style="width:11%"></i></div>
          <div class="sub" id="mOpenSub">المدينة الأم مفتوحة — الباقي بيتفتح بالوثائق</div>
        </div>
      </div>

      <div class="mapwrap" id="mapWrap">
        <canvas id="mapLines"></canvas>
        <div id="mapInner"></div>
        <div class="mapzoom">
          <button id="mzin" aria-label="تكبير">+</button>
          <button id="mzout" aria-label="تصغير">−</button>
          <button id="geoBtn" aria-label="الأماكن" title="الأماكن على الخريطة"></button>
          <button id="mapInfoBtn" aria-label="معلومات المدن" title="معلومات المدن">مدن</button>
        </div>
        <div class="maphint">اسحب للتحريك · دوس على مدينة أو مكان</div>
      </div>

      <div class="mcard" id="mcard">
        <div class="h">
          <div class="nm" id="mcName">—</div>
          <span class="st" id="mcState">—</span>
        </div>
        <div class="lines">
          <div class="ln"><span>الوثائق المطلوبة</span><b id="mcNeed">—</b></div>
          <div class="ln"><span>معاك</span><b id="mcHave">—</b></div>
          <div class="ln"><span>السفر</span><b id="mcCost">—</b></div>
          <div class="ln"><span>الوثائق</span><span class="pips" id="mcPips"></span></div>
        </div>
        <button class="btn" id="mcBtn">أنت هنا</button>
      </div>
  </div>

  <div class="tahpanel scrolly" id="tahFriends">
    <div class="panel tcard">
      <div class="soonico" id="frIco"></div>
      <div class="tcard-h">تحدي الأصدقاء <span class="tagp">قريب</span></div>
      <div class="tcard-p">تحدّي صاحبك على نفس الوثيقة: مين يختمها الأول وبأقل غلط. الطاقة اللي في إيدك هي اللي بتلعب بيها، وكل واحد بيلعب على حسابه.</div>
      <button class="btn block" id="frBtn" disabled>ادعو صاحبك — قريب</button>
      <div class="cost-note" style="text-align:center;margin-top:7px">محتاج ربط حساب صاحبك، وده لسه مش مبني.</div>
    </div>
  </div>

  <div class="tahpanel scrolly" id="tahBeasts">
    <div class="panel tcard">
      <div class="soonico" id="bzIco"></div>
      <div class="tcard-h"><span id="bzTitle">تحدي الوحوش</span> <span class="tagp" id="bzTag">جاهز</span></div>
      <div class="tcard-p" id="bzBody"></div>
      <div class="edlist" id="bzList" style="max-height:36dvh"></div>
      <button class="btn ghost block" id="bzReport" style="margin-top:7px">تقرير الانتباه والنفس</button>
      <div class="cost-note" id="bzNote" style="text-align:center;margin-top:7px"></div>
    </div>
  </div>
</div>

<!-- ==================== ٤. شاشة السوق ==================== -->
<div id="marketScreen" class="screen">
  <div class="mtop banner">
    <div class="mtitle">السوق<small id="mkSub">الموارد · الكتب · المزاد</small></div>
    <span class="tasks" style="border:none;background:none;padding:0"><span class="att" id="mktGold">ذهب <b>—</b></span></span>
  </div>
  <div class="mtabs" id="mkTabs"></div>
  <div class="scroll" id="mktScroll"></div>
  <div class="wfoot">
    <div class="cost-note" style="text-align:center;margin-bottom:2px">البيع دايمًا أرخص من الشراء — الفرق ده مكسب السوق.</div>
  </div>
</div>

<!-- ==================== ٥. شاشة المنهج والأسئلة ==================== -->
<div id="currScreen" class="screen">
  <div class="mtop banner">
    <div class="mtitle"><span id="currTitle">المنهج والأسئلة</span><small id="currSub">مذاكرة الكتب والوثائق</small></div>
  </div>
  <div class="mtabs" id="currTabs"></div>
  <div class="scroll" id="currScroll"></div>
</div>

<div class="navbar" role="navigation" aria-label="التنقل الرئيسي">
  <button class="nav on" id="navCity" data-screen="city" aria-label="المدينة" aria-current="page">
    <img class="nico" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACUUlEQVR4nO2Wv2sUQRTHPwmpjnCcvUhIYieicIEkWPgP2FkopEhhJaSzsjVdrMVCSArxL4hXi6jXqBE1QlAsRE/OE5XseZK9eW8s9sfd7d7szRZiky882Nm3+9nvvJl5LBzrWMf6z5oaHpw7WbGTXnj1uTc16ZkynJlsYq95O70+v3IjN/aVLydnAFHev/jIw6cH48e+8uRMJxdp2URQUawq48aTyluWM50jiEFU0PTFzNhXnpz8Ehil8eTAPfaVJyfd0T47N1HRSSjLGVmCvd2bbG+u8eMwzMX25hpXLq14gctwRpdANF2js6eq6e3Xnw5RVaz1nFwJzqgBYxARAKwqP/8I37v9iCklNmIJTqYCg6QdCiBy7nkUfTnjDUiUVAud2DWAiqJx6R7dWQegvn4vzT/fuQbAxes73hzI9AErgmpUundfuoRHhvDIxM4ldd7cb6Ufv3D6RGqmud8qxclVQE3k/P6ty2QVdbHI+cZWA4DVxRrtIGR1scazD7/Y2GowW5nx5uQqYOJu5Qq1SrcXzWR5oUY76KMW2kGf5YUaAN2e8eKMNSDx2rniwe5LAJbmq7SDELU2jXYQsjQfHbkzV+8WcoZPwYiBJOkKgPpclU5gsJZcdAJDfa4ar7Wb4+wDYgwan1+XJJ6xS2++/o4n4+Y4N6FPs0lmW5QHCjmqrgrIoIO5JFpcgSRVxHF2QslsENcHCisw5iN5hsuAGXQwl9TqhApEuSKOdS2BiuHx21axAYVvQb/wGWAiJ1GpH5KkCflotpL/2crK5xf/n+svcurKevQmHiEAAAAASUVORK5CYII=" alt="" aria-hidden="true">
    المدينة
  </button>
  <button class="nav" id="navBag" data-screen="bag" aria-label="الحقيبة">
    <img class="nico" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACgklEQVR4nO1XQWgTQRR9ikgQxEMh0ggioqWHUCS0qd5EiohBKopHD6XiybMiCl4EURAvBfHkoafiRRFFrIhQaW0SitWkbWIVbE3SaCMpsaXIzh8Pm91ms3+cWWm96IOFyd//33/z/84fAvzHv45Npo7RcEgGJc98XdXybwlCeKuvy9j34v2UkZ9WQOPOBRGmCzUt6eTnqhurq4K2RNFwSF4/GwMAzBT1yR20R7bj6uCEtg1GLZAkPcnfzS2xfh27d7jrodF5I6FGAgQRSEo3efbTIut3Oh5BrvQDAFz/dRFAJEFkE8o6cXNpo+GQ5Px08PWnM7It8HELinRxxc3LVuDpjcSGJT9++YnnNytACInUbAX74oe1hLPJV8bJR6bKPhsvoN5Lkz46PTcBR8cKICFARMiNvTQmNwERmQmwpIRQ7P7mg3FtoktnunkBjE3xDQhWrYPUox7lu67eF8pYaVoBEvL3vbUEJiarPvPzZMWOV8QafwOC9AJI+Hfj7FwVy01HZQtGZ74BAA62tXAOECR8ZllP3NyCN/kKK0gpoO/2iLs+37MX94Y/AgC697e4AtgKyLUKjH9YS5rMlMwFrFqEa6fakVtYxsNkAf13Xrvvzh3ZAwCQlsBw6ruSdCy/iHR2wWM7Gd+F919qyM5VPXbfXRANh+SV3jbkyyse++N00V5stZSJXfy093WiM+IxZwo1TM8veS6yzVy8cwoan0SsFYlYq03e8Az0H/LZHN9mDu7b5AcRCQjFWT52YKe7fva2jAt3Uz67KtZ4EgrdHKjjaEe4gVzvbzwHLJIQAS4ZUxjPAdKM4j+FZDbFV0BITJWW110AB/YYbnRSk39Mfw2/AKscckRAi5XvAAAAAElFTkSuQmCC" alt="" aria-hidden="true">
    الحقيبة<span class="nbadge" id="bagDot">—</span>
  </button>
  <button class="nav fab" id="navSeven" data-screen="tahaddi" aria-label="تحدي">
    <img class="nico" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEKUlEQVR4nO2UXUyTVxjHfyVoGMYty5xLFkOiGNgkUETFaLIsS4yLCctiZrJ4uWy6bLe7WOJilsWpQ2KmV17s48Iw9QIHKOPLFii8La1UpBDYSvgagS2ZUj5CocB73ncX5RzelpaWfVxtzxU87//rPOc5hf/rv162VIA9eUWm/HtksDclfrOchB+tAgDDwQC5+fa0BCXXykk3TIyItR73j5imaZp78orM+HDxPMmVHFnJeBnJxGR6f98QuhD4+4YYDgZShh8OBmI4lyqur5tEygByVLn5dg4W7kUIgRCCi+Vfq5PGc6w9iW+qv893334fo5lWgHiCFHzj2JtqClZD6717Hg0ovGEYG5pDilcghQeDATwP+1T/aGkheXFjjce0PGjk5s3KvxfAGmIgGKCzc20Hjhyxs281RPy3VkcTlZU/pDSHDa5AlhTYl2/n0GG7Gq+mdQPQ+3MATetWfWdzQ9rmaQWwChW9audAaQm6EJx9/z0AVnTQhUAXAueDRm7dup22edoBrIK6Dh+f/QAA3+MAHs27qaWLr8x0gbIO74/eu7urh063W/U72pzcrbq7WbnNBwBwdfrxejrU/5qrheofq/+KVPpXIMup+fB1amrs7a0OZe7UfP9eAPkcdV1X5h1tTmpragG4XHGVa1e+jMH+YwGkYJ3DxUOvW229WF26C19dQReC0qOvUedwbSpEygBSqKbRid/nUad3t7dSX/cTAIXFB1Tf7/NQ0+hMO8S651K8a6sizWW/AkBVXTOB7i6F8Xk6aG5sjOHFY+wlhzhVdhyAZxd+Uf2eieUYz4QTcF0rUMQ7NfV0d6299U7NpcxHBntt8s2fKjtOQdF+hevu8nKnpl6ZS80NJyBPvxBZy5WdFb3njy7dpsvrpsXhUOZWrhx3ZdU9+noecePcaZJpWacQM4GFSIYinCx+EYDm8jwAbpw7jbnBL53sCV0oc8mVWlb9dRPI25FlArxtj4I9o3M8mVsCwHV1Nyc+G1ak+HuUZd2fhou5vP7JKFZNgNrAEwAGn0ZsADZpDFBWtIPfZpcV+OXntlLX+5TyMzs5uPcZAN76fDRhCGl+/4vdAPiHFvn0mz+SasrKBDhR8AIAE9NL6sP4dISxqUUAhDDwBcMAVJ/P4eSF8UQDoPp8jsLJEsJkbGqRnOezlIf0a+ifiu6AYZpMzi5hmCaGafJrKEJofoXQ/AoAWn8YQxgYwuD6vamE5gCGLhRO6w8rk9D8Ci9t36L0J2eX8I7NAatL2DQQYue2TMZDEcZDEabDUePsLIPsLIO2QBh7zha0gTBtgXASe3jn8mQMTvI38siQy2CYJjMLOjMLOhBdkp6JZZu863crfufDY9uBxEsoe7ouaO9bVL2eiWWb9HAEZ5hZ0CnZtU152GDtBchmotNZNzydV5AME+/1J92x2qRj7e26AAAAAElFTkSuQmCC" alt="" aria-hidden="true">
    تحدي
  </button>
  <button class="nav" id="navMarket" data-screen="market" aria-label="السوق">
    <img class="nico" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACeklEQVR4nO1WQWsTQRh9G4qEECVeClq0EmkJIiK0UpCgtAQL4g/w4h9QDyLSc/HgwYMXS08FiyL6A4oglBQxNpUN2kCoiW1pQWxrE2RLk02VzIyHdcbdmZ2kxW17yYOBmfdmvu8x883sAm200cYhw+Cd87EIO+jkBcs2OtzEfOqyMqn6ZNQzjt4fDYRPXrgGAPAYIIQh+3PLM/GiZChTtgLhOULuQd9MFgPHj4EyJpqMoHjFQMGyDQBoMALCqGgyguJ5vg5lAWGgVO9Yp+2V5wjJRDKTQ1/sKAhjGHg15tFmb94JhOcFqBjg20IZ3dfz53kAnyMA9McQ9PZrDQx+/uR0+lOCm8tNg2iqWcePrCz6xmlqoGDZRqIzzO4O9whu7K0T6H3FcgxKa3Q8APjFaWqAg1CGlbKN0kYVAJC6MiQ03t+x/i0PxxqeOQ5CSpzY6aThnqE1QKlTiIwxRCPOPTZfnBX6pVvLCMcayK3+NvrPHGF+ejRCPXH8oFxD9w5QylDZdp5mczKOj3lbNHMyDgAQyTX6y+wSKGXQPYbNDfxdZU50I5uvgRIqWjZfgznRvSu92XPsOYJEZ1jMevZuFQAQjQCMOFsp4+HzCoDWerrwQ8lR3NwxANf/ABdHbvR6goyniwCAufEuzC78Enx6vo6pTE2Mm+m3hxKemI+nvuoNPLjeg6VN27NgeuEbACDz9AQevbYAAG8+1AEAqXOnWupufFmrorS2pTdwbziO5XIdMmaK3xVuMNG1a52juF7F4vq2MKB+Dan/M3y196TCuee10gUnUXv+HP8vmBTbxwAB8anooCBfR98jKG3UZHrfoBThQSXmRXjo+ANXZ/COinkuTgAAAABJRU5ErkJggg==" alt="" aria-hidden="true">
    السوق
  </button>
  <button class="nav" id="navCurriculum" data-screen="curriculum" aria-label="المنهج">
    <img class="nico" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACPUlEQVR4nO1WQWsTQRT+Ch5y8JCTvWoiorcsjaWWEENoFbV49lT8D9JL9aaIiF4CnsVbFNqD4KWV0oqorUKLlCptUnJS6KlCkBUy73lIdvbNzK67RsXLfrCwb/Z7b76Zb2ZngAwZMmT4zxiRQamQ5+B9a/9wxKX/GaLqH7FJm+0OvOJxgzysILuGrB/AEQAobLbbRotXLKaeHbtTu9ajh/eMOFJAZ3vDUr0rxJxCqZBnv+s7mbmjOYff2X5rcJgpWQCRSdr/+E6I+QQAODN6AvNXT+r2u89b+pvk2yAyXUklQKK1tR4yCWgdfMfOl67zLQ7MiQLolwIMJhGIWI8qTV4KC3pgpQAAK0svdGv9whW3GLExoiDPzpX5TL+xBmpTl2ILAoAajD6YAcmRuUA4O0NbUK1fNOJGownFADHAEZw4O5IXIYcz8Hp1WTdXatORxYhDG2SnMlfmJ68B6oGo7+VktR5bEABUsAjZ5cjcvjiVUoCKtmCiUjPiRqMJooEF7HKGt4BCCzbevNLN45PVCK39BRhlgcyV+cmLUIUCyhOV2IJaAPcfmyNzpbgUFvSwtBL+SqdrZwEAY+PnLGITTAQW20BymMJ/wvLqe6ebWAGed9mIb85dx537jwEAU+fLptbBNgxslRa8XPug3xeeLqQTYB+zpUKevbEZHd+6MYvbD57o2N6GcqSLzxaNjuKO8NSXDPuc97s+rpVHsbZ3CAD4+u2HPo6TOh1KgI3Tx3LObefzgf/Xr3EZ/jl+AlYmdyxToejHAAAAAElFTkSuQmCC" alt="" aria-hidden="true">
    المنهج
  </button>
</div>

<!-- ==================== الإعدادات والبيانات ==================== -->
<div class="sheet" id="loginSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind">دخول الطالب</span><span class="doc-lesson" id="loginSub">الكود اللي معلمك ادّاهولك</span></div>
    <div class="doc-title">اكتب كود الطالب</div>
    <div class="login-note">الكود بتاخده من معلمك. اللعبة شغالة عادي من غيره، والدخول بيخلي تقدمك يوصل لمعلمك.</div>
    <input class="login-input" id="loginCode" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD2345" maxlength="16">
    <div class="login-msg" id="loginMsg"></div>
    <button class="btn block" id="loginGo">دخول</button>
    <button class="btn ghost block" id="loginClose" style="margin-top:8px">إلغاء</button>
  </div>
</div>

<div class="sheet" id="menuSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind">الإعدادات والبيانات</span><span class="doc-lesson" id="menuVer">—</span></div>
    <div class="panel" style="margin-top:8px">
      <div class="row"><span class="hlabel">إعدادات اللعبة</span></div>
      <button class="setrow" id="setMotion"><span>تقليل الحركة</span><i class="sw" id="swMotion"></i></button>
      <button class="setrow" id="setHaptic"><span>اهتزاز عند اللمس</span><i class="sw" id="swHaptic"></i></button>
    </div>
    <div class="panel" style="margin-top:8px">
      <div class="row"><span class="hlabel">البيانات</span></div>
      <div id="dataInfo" style="font-size:10.6px;color:#a9977a;font-weight:400;line-height:1.8;margin-top:4px">—</div>
      <button class="btn block" id="dataReset" style="margin-top:7px;background:linear-gradient(#7a2a1c,#5a1d12);border-color:#a5442e">تصفير اللعبة</button>
    </div>
    <button class="btn ghost block" id="menuLogin" style="margin-top:9px">دخول الطالب بكوده</button>
    <button class="btn ghost block" id="menuRefresh" style="margin-top:9px">تحديث المحتوى</button>
    <button class="btn ghost block" id="menuHelp" style="margin-top:9px">شرح اللعبة</button>
    <button class="btn block" id="menuClose" style="margin-top:9px">تم</button>
    <div class="cost-note" id="menuNext" style="text-align:center;margin-top:9px;line-height:1.8"></div>
  </div>
</div>

<div class="sheet" id="drawSheet">
  <div class="box">
    <div class="doc-head"><span class="infokind">سحب مكافأة</span><span class="doc-lesson" id="drawFrom">ختم وثيقة</span></div>
    <div class="doc-title" id="drawFam">—</div>
    <div class="drawfam" id="drawHint">نسب المكسب ظاهرة قبل السحب — الطبقات التلاتة لكل عائلة.</div>
    <div class="odds" id="drawOdds"></div>
    <div class="drawres" id="drawRes"></div>
    <div class="ygobtns" style="gap:8px;margin-top:8px">
      <button class="ygobtn buy" id="drawGo" style="padding:9px 0;font-size:11px">اسحب</button>
      <button class="ygobtn" id="drawDone" style="padding:9px 0;font-size:11px">خلاص</button>
    </div>
  </div>
</div>
<div class="sheet" id="infoSheet">
  <div class="box">
    <div class="doc-head"><span class="infokind" id="infKind">شرح</span><span class="doc-lesson" id="infFrom">—</span></div>
    <div class="doc-title" id="infName">—</div>
    <div class="infobody" id="infBody">—</div>
    <button class="btn block" id="infClose" style="margin-top:10px">تم</button>
  </div>
</div>
<div class="sheet" id="lvSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind" id="lvFam">عائلة</span><span class="doc-lesson">مستويات الكارت</span></div>
    <div class="doc-title" id="lvName">—</div>
    <div class="lvrow" id="lvRow"></div>
    <div class="cost-note" id="lvNote" style="margin-top:6px;text-align:center">—</div>
    <button class="btn block" id="lvClose" style="margin-top:9px">تم</button>
  </div>
</div>

<div class="sheet" id="helpSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind">شرح اللعبة</span><span class="doc-lesson">مدينة العلم</span></div>
    <div class="tabs" id="helpTabs">
      <button class="tab on" data-hp="sys">النظام</button>
      <button class="tab" data-hp="parts">المكونات</button>
      <button class="tab" data-hp="how">إزاي تلعب</button>
    </div>
    <div class="helpsec" id="helpBody" style="margin-top:6px">—</div>
    <button class="btn block" id="helpClose" style="margin-top:10px">تم</button>
  </div>
</div>

<div class="stampwrap" id="stampwrap"><div class="stamp"><span id="stampMain">تمّ الختم</span><small id="stampSub">مدينة العلم</small></div></div>
<div id="toasts"></div>

<script id="gameContent" type="application/json"></script>
<script src="assets/content.js"></script>
<script src="assets/app1.js"></script>





<div class="sheet" id="geoSheet">
  <div class="box">
    <div class="doc-head"><span class="doc-kind" id="geoKind">مكان</span><span class="doc-lesson" id="geoWhere">الخريطة</span></div>
    <div class="doc-title" id="geoTitle">—</div>
    <div class="doc-body" id="geoBody"></div>
    <button class="btn block" id="geoClose" style="margin-top:10px">تم</button>
  </div>
</div>



<script src="assets/app2.js"></script>






<!-- v28: المحتوى من السيرفر (Supabase REST) — كاش + أوفلاين -->



</body>
</html>
