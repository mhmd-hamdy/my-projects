// // (function(){
// //   console.log('mhmd hamdy')
// // },2000);





// // console.log(typeof(document));



// // let x ="mhmd hamdy";

// // let z = x.indexOf("y");

// // console.log(z);
// // let y = x.includes('m');
// // console.log(x.length);
// // console.log(x.includes('s'));
// // console.log(y);










// {
// let text = "mhmd hamdy";
// let letter = "h";
// let indexes = [];
// let position = text.indexOf(letter);

// while (position !== -1) {
//   indexes.push(position);                // احفظ المكان
//   position = text.indexOf(letter, position + 1); // دور من بعد المكان الحالي
// }

// console.log(indexes);

// }


// {
//   let text ='hany hamdy';
//   let letter ='h';
//   let indexes =[];
//   let position = text.indexOf(letter);
//   while (position !== -1) {
//     indexes.push(position);
//     position =text.indexOf(letter, position + 1);
//   }
//   console.log(indexes)
// }




// {
  
//   function namb ( x = -1 ) {
//     let t = x ;
//     return function (){
//       t++;
//       if (t === 2) return;
//       console.log(t);
      
//     }
//   }
//   let y =  namb();
//   let o =  namb();
//   y()
//   y()
//   y()
//   y()
//   o()
//   o()
//   o()
//   o()
//   for (let u = 0; u <= 100; u++ ) {
//   y()
//   o()
//   break;
//   }
//   // while (y !== 10000) {
//   //   y()
//   //   o()
//   // }
// }






// {
//   function makeCounter() {
//   let count = 0; // المتغير الخاص اللي الدوال كلها هتتعامل معاه

//   return {
//     x: function() {
//       count++;
//       console.log("زاد:", count);
//     },
//     c: function() {
//       count--;
//       console.log("نقص:", count);
//     },
//     m: function() {
//       count = 0;
//       console.log("اتصفر:", count);
//     },
//     z: function() {
//       console.log("القيمة الحالية:", count);
//     }
//   };
// }

// let counter = makeCounter();

// counter.x(); // زاد: 1
// counter.x(); // زاد: 2
// counter.c(); // نقص: 1
// counter.z();    // القيمة الحالية: 1
// counter.m();    // اتصفر: 0
// counter.z();    // القيمة الحالية: 0

// }




// {

// }


// {
//   let pattern = /bye/;
// let text = "hello world";

// console.log(pattern); // false

// }

























































{
  {
  let emailInput = document.getElementById('email');
  let nameInput = document.getElementById('name');
  let domainInput = document.getElementById('domain');
  let addEvent = document.getElementById('add');
  let cleanEvent = document.getElementById('clean');



  addEvent.addEventListener("click", function() {
      let emailValue = emailInput.value.trim().toLowerCase();
      let emailIndex = emailValue.indexOf("@");

    // ✅ تحقق أن فيه '@' ومش في الأول
    if (emailIndex <= 0) {
      alert("❌ الايميل لازم يحتوي على '@' بعد الأحرف الأولى ولا يمكن أن تبدأ بها '@'");
      return;
    }

    // ✅ استخراج الاسم والدومين
    let name = emailValue.slice(0, emailIndex);
    let domain = emailValue.slice(emailIndex + 1);

    // ✅ تحقق من وجود الدومين
    if (domain.length === 0) {
      alert("❌ لازم يكون فيه دومين بعد '@'");
      return;
    }

    // ✅ تحقق من وجود نقطة
    if (!domain.includes('.')) {
      alert("❌ لازم يكون فيه نقطة '.' بعد '@' (زي .com)");
      return;
    }

    // ✅ لو الدومين بيبدأ بـ gmail، نتحقق من الفرق
    let correctDomain = "gmail.com";
    if (domain.startsWith("gmail")) {
      let missing = [];
      let minLength = Math.min(domain.length, correctDomain.length);

      for (let i = 0; i < minLength; i++) {
        if (domain[i] !== correctDomain[i]) {
          missing.push(correctDomain[i]);
        }
      }

      if (domain.length < correctDomain.length) {
        // لو المستخدم كتب جزء بس، نضيف باقي الحروف الناقصة
        missing.push(...correctDomain.slice(domain.length));
      }

      if (missing.length > 0) {
        console.log("❌ الحروف الناقصة في الدومين:", missing.join(""));
      } else {
        console.log("✅ الدومين مطابق تمامًا");
      }
    }

    // ✅ عرض القيم بعد التحقق
    nameInput.value = name;
    domainInput.value = domain;

    console.log("الاسم:", name);
    console.log("الدومين:", domain);
  });




  cleanEvent.addEventListener("click", function() {
  emailInput.value = "";
  nameInput.value = "";
  domainInput.value = "";
  console.log("✅ تم مسح جميع الحقول");
});

}

}












// object
// {
// let student = {
//   name : 'mhmd',
//   age : 30,
//   address : 'cairo',
//   phone : '0100000000',
//   gender : 'male',
//   level : 3
// }

// console.log(student);
// console.log(student.name);
// console.log(student.age);
// console.log(student.address);
// console.log(student.phone);
// console.log(student.gender);
// console.log(student.level);
// student.level = 5;
// console.log(student.level);
// console.log(typeof(student));
// student.email = 'mhmdhamdy@gmail.com';
// console.log(student);
// console.log(student.email);

// }





























