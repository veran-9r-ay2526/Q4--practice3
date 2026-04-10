function showCatgentry(){
        var catgInp = document.getElementById("catgInp").value;

        switch (catgInp) {
            case "E":
                document.getElementById("showCatg").innerHTML = "Category: Electronics";
                break;
            case "C":
                document.getElementById("showCatg").innerHTML = "Category: Clothing";
                break;
            case "B":
                document.getElementById("showCatg").innerHTML = "Category: Books";
                break;
            default:
                window.alert("Invalid Section Number");
        }
    }
