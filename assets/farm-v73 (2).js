/* v73 — حصاد المزرعة: مضاعف الإنتاج (pH/تسميد/دورة/آفات) + تسجيل عائلة المحصول للدورة الزراعية
   ملف مستقل بيتحمّل بعد app1.js، بيعيد تعريف harvestTap بنفس منطق اللعبة + الإضافتين. */
(function(){
  function normP(p){
    if(!p)return p;
    if(!p.fert)p.fert={n:25,p:20,k:20};
    if(!Array.isArray(p.pests))p.pests=[];
    if(typeof p.ph!=="number")p.ph=(typeof SOIL_PH!=="undefined"&&SOIL_PH[p.soil])||7;
    return p;
  }
  function yieldOf(p,crop){
    try{
      normP(p);
      if(typeof farmYield==="function")return farmYield(p,crop);
    }catch(e){}
    return 1;
  }
  function afterHarvest(i,crop){
    try{
      var f=(typeof farmX==="function")?farmX():farmState();
      f.lastFam=f.lastFam||{};
      f.lastFam[i]=(typeof CROP_FAM!=="undefined"&&CROP_FAM[crop.id])||null;
      save();
    }catch(e){}
  }

  /* حراسة عامة: أي بلوت من غير حقول التربة/التسميد/الآفات يتكمّل قبل الحساب
     (نسخة app1.js اللي على الحي فيها farmYield من غير الحماية دي) */
  ["farmYield","fertMult","phPenalty","pestLoss"].forEach(function(fn){
    var orig=window[fn];
    if(typeof orig!=="function")return;
    window[fn]=function(pl,crop){ normP(pl); return orig.call(this,pl,crop); };
  });

  window.harvestTap=function(i){
    var f=farmState(),p=f.plots[i];if(!p)return;
    var info=plotInfo(p),crop=info.crop;if(!crop)return;
    askSeq([pickQ(FARM_Q.harvest),pickQ(FARM_Q.harvest)],function(right){
      var hp=healthMult(info.health),off=p.off?0.6:1,ym=yieldOf(p,crop);
      var food=Math.round(crop.food*hp*off*ym)+5*right;
      var gold=Math.round((crop.gold||0)*hp*off*ym);
      S.res.food=(S.res.food||0)+food;
      if(gold)S.res.gold=(S.res.gold||0)+gold;
      f.seeds[crop.id]=(f.seeds[crop.id]||0)+2;
      afterHarvest(i,crop);
      f.plots[i]=null;
      var msg="حصاد "+crop.name+": +"+ar(food)+" طعام"+(gold?" و +"+ar(gold)+" ذهب":"")+" · +٢ بذرة";
      if(Math.random()<0.2){try{drawCard("land");msg+=" · وكارت من الحصاد!"}catch(e){}}
      save();renderTop();renderFarm();toast(msg,"good");
    });
  };
})();
