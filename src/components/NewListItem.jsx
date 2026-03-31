export default function NewListItem (){
    return (
        <>
       <label>Birthday:</label>
        <select id="month" name="month">
            <option value="">Month</option>
        </select>
        <select id="day" name="day">
            <option value="">Day</option>
        </select>
        <select id="year" name="year">
            <option value="">Year</option>
        </select><br></br>
        </>
    );
}