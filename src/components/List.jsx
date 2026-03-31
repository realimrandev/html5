export default function List (){
    return (
        <>
     <form>

        <label for="">First Name:</label>
        <input id="" type="text" placeholder="John"></input>
        &nbsp; <label for="">Last Name:</label>
        <input id="" type="text" placeholder="Smith"></input><br></br>
        <label for="">Male</label>
        <input type="radio" id="male" name="gender" value="male"></input>
        <label for="female">Female</label>
        <input type="radio" id="female" name="gender" value="female"></input>
        <label for="other">Other</label>
        <input type="radio" id="other" name="gender" value="other"></input><br></br>
        </form>
        </>
    );
}