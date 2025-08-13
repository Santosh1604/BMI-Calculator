function bmicall(){
    weight=prompt("Enter your weight");
    heightcm=prompt("Enter your height");
    height=heightcm/100;
    var bmi =weight/height**2;
    document.getElementById("para").innerHTML = "Your BMI is " + bmi.toFixed(2);
}