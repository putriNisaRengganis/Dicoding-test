<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vacancy</title>
</head>
<body>
    <a href="/vacancy/create">Create New Vacancy</a>
    <h1>Vacancy List</h1>
    <br>
    <table border ="1">
        <tr>
            <td>No</td>
            <td>Title</td>
            <td>Company</td>
            <td>Description</td>
            <td>Location</td>
            <td>Work Type</td>
            <td>Employment Type</td>
            <td>Status</td>
        </tr>
        @foreach ($vacancies as $vacancy)
        <tr>
            <td>{{ $loop->iteration }}</td>
            <td>{{ $vacancy->title }}</td>
            <td>{{ $vacancy->company }}</td>
            <td>{{ $vacancy->description }}</td>
            <td>{{ $vacancy->location }}</td>
            <td>{{ $vacancy->work_type }}</td>
            <td>{{ $vacancy->employment_type }}</td>
            <td>{{ $vacancy->status }}</td>
            <td>
                    <a href="/vacancy/{{ $vacancy->id }}"> Detail Deskription </a>
                    <a href="/vacancy/{{ $vacancy->id }}/edit">Edit</a>
                    <form action="/vacancy/{{ $vacancy->id }}" method="POST">
                        @csrf
                        @method('DELETE')
                        <button type="submit">Delete</button>
                    </form>
            </td>
        </tr>
        @endforeach
    </table>
        
</body>
</html>