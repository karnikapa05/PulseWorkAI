import Card from "./Card";

function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div class="box1">

        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxzjpOv74SzMEtyPIHFMj4B7_O0OZ8dCDgl6cNuoB7mQ&s=10" price="Rs.3000"/>
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSquTvvpJ_AhV9u3u_Ftm8eSLydKVPBHMYxg2rPkBDHyQ&s" price="Rs.4000"/>
        <Card name="Fastrack" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4uwxJJU2lxEbMgjsEABM8JWMwwGmV52HOfm5hC55KBg&s=10" price="Rs.5000"/>
        </div>
        </>
    )
}

export default Watches;