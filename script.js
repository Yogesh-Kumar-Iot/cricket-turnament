import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

const firebaseConfig = {

apiKey: "AIzaSyDwX1qDWiSXHkJxCotlu4_vuDfh7pR2r9I",

authDomain: "cricket-d0c71.firebaseapp.com",

databaseURL: "https://cricket-d0c71-default-rtdb.asia-southeast1.firebasedatabase.app",

projectId: "cricket-d0c71",

storageBucket: "cricket-d0c71.firebasestorage.app",

messagingSenderId: "346776556712",

appId: "1:346776556712:web:32ad1a9d517e5c8e8fde9d"

};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);


const form=document.getElementById("teamForm");

form?.addEventListener("submit",e=>{

e.preventDefault();

const team=document.getElementById("team").value;

const captain=document.getElementById("captain").value;

const village=document.getElementById("village").value;

const mobile=document.getElementById("mobile").value;

push(ref(db,"teams"),{

team,
captain,
village,
mobile

});

alert("Team Registered");

form.reset();

});