<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vacancy Create</title>
</head>
<body>
    
<form action="/vacancy" method="POST">
    @csrf
    <label for="title">Title:</label><br>
    <input type="text" id="title" name="title"><br>

    <label for="company">Company:</label><br>
    <input type="text" id="company" name="company_name"><br>
    
    <label for="description">Description:</label><br>
    <textarea id="description" name="description"></textarea><br>
    
    <label for="location">Location:</label><br>
    <input type="text" id="location" name="location"><br>
    
    <label for="work_type">Work Type:</label><br>
    <select id="work_type" name="work_type">
        <option value="wfo">WFO</option>
        <option value="wfh">WFH</option>
        <option value="hybrid">Hybrid</option>
    </select><br>
    
    <label for="employment_type">Employment Type:</label><br>
    <select id="employment_type" name="employment_type">
        <option value="full-time">Full-Time</option>
        <option value="part-time">Part-Time</option>
        <option value="contract">Contract</option>
        <option value="internship">Internship</option>
    </select><br>
    
    <label for="status">Status:</label><br>
    <input type="text" id="status" name="status"><br><br>
    <br>
    <button type="submit">Submit</button>
</form>
</body>
</html>