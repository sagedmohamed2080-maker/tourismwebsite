// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDumxRZ5r6FKBeWbD9w-ncSyGb19Y9Ls-A",
  authDomain: "project1-77e57.firebaseapp.com",
  projectId: "project1-77e57",
  storageBucket: "project1-77e57.firebasestorage.app",
  messagingSenderId: "270806294798",
  appId: "1:270806294798:web:9b1185ac4428d51eaef75f",
  measurementId: "G-BPL3G190Z4"
};
firebase.initializeApp(firebaseConfig);
const db=firebase.firestore();
document.getElementById('contactform').addEventListener('submit' ,async function (e) {
 e.preventDefault();
 const name=document.getElementById('name').value;
  const email=document.getElementById('email').value;
   const phone=document.getElementById('phone').value;
    const dob=document.getElementById('date').value;
     const message=document.getElementById('message').value;
     try{
       await db.collection("messages").add({
    name,email,phone,dob,message,createdateAt:new Date()   
       });
       alert("تم الارسال بنجاح")
     }catch(error){
        alert("لم يتم الارسال بنجاح")
        alert(error)
     }
});