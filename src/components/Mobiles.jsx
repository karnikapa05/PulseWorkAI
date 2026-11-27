import Card from "./Card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
        <div class="box1">
          <Card name="Iphone" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSAggsEgFVWmP-1z380u1Pxc9nY_aG-Nm-_kzvVDjG9A&s=10" price="Rs.80000"/>
          <Card name="Vivo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE08NP8dQoASd0Gl8HnwyXzJYBnJPZtx2fGeBn_O1DZw&s" price="Rs.40000"/>
          <Card name="Samsung" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNT5bsTfxcTysjpJeajrwVyzL2lhRDvec66OR2-hKv5w&s=10" price="Rs.60000"/>
        </div>
        </>
    )
}
export default Mobiles;