function showInfo(place) {
    const title = document.getElementById("infoTitle");
    const text = document.getElementById("infoText");

    switch (place) {

        case "chedi":
            title.innerText = "เจดีย์หลวง";
            text.innerText = "เจดีย์ประธานของวัดเจดีย์หลวง สร้างในสมัยอาณาจักรล้านนา เคยเป็นที่ประดิษฐานพระแก้วมรกต";
            break;

        case "viharn":
            title.innerText = "วิหาร";
            text.innerText = "สถานที่ประกอบพิธีกรรมและกิจกรรมทางพระพุทธศาสนา";
            break;

        case "main":
            title.innerText = "พระประธาน";
            text.innerText = "พระพุทธรูปสำคัญ เป็นศูนย์รวมศรัทธาของพุทธศาสนิกชน";
            break;

        case "city":
            title.innerText = "เสาหลักเมือง";
            text.innerText = "ศูนย์รวมจิตใจของชาวเชียงใหม่ ใช้ประกอบพิธีสำคัญของเมือง";
            break;

        case "gate":
            title.innerText = "ประตูวัด";
            text.innerText = "ทางเข้าออกสำคัญของวัดเจดีย์หลวง";
            break;

        case "north":
            title.innerText = "ท้าวเหนือ";
            text.innerText = "เทพผู้คุ้มครองทิศเหนือ ตามความเชื่อของล้านนา";
            break;

        case "south":
            title.innerText = "ท้าวใต้";
            text.innerText = "เทพผู้คุ้มครองทิศใต้ ปกปักรักษาพื้นที่ศักดิ์สิทธิ์";
            break;

        case "bell":
            title.innerText = "หอระฆัง";
            text.innerText = "ใช้ตีระฆังบอกเวลาและประกอบพิธีทางศาสนา";
            break;

        case "mun":
            title.innerText = "อาจารย์มั่น";
            text.innerText = "สถานที่ระลึกถึงพระอาจารย์มั่น ภูริทัตโต พระสายวิปัสสนา";
            break;

        case "teacher":
            title.innerText = "บูรพาจารย์";
            text.innerText = "สถานที่เคารพบูชาครูบาอาจารย์ในสายพระกรรมฐาน";
            break;

        case "wish":
            title.innerText = "หลวงพ่อปรารถนา";
            text.innerText = "พระพุทธรูปที่ประชาชนมักมาขอพรให้สมปรารถนา";
            break;

        case "sleep":
            title.innerText = "พระนอน";
            text.innerText = "พระพุทธรูปปางไสยาสน์ สื่อถึงปรินิพพาน";
            break;

        default:
            title.innerText = "ข้อมูลสถานที่";
            text.innerText = "ไม่มีข้อมูล";
    }
}
