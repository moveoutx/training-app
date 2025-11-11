import React, { useState } from 'react';
import './App.css';

interface Training {
    id: string;
    date: string;
    distance: number;
}

function App() {
    const [trainings, setTrainings] = useState<Training[]>([]);
    const [date, setDate] = useState('');
    const [distance, setDistance] = useState('');

    const parseDate = (dateStr: string): Date | null => {
        const parts = dateStr.split('.');
        if (parts.length !== 3) return null;

        const day = parseInt(parts[0]);
        const month = parseInt(parts[1]) - 1;
        const year = parseInt(parts[2]);

        const date = new Date(year, month, day);
        return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
            ? date
            : null;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!date || !distance) return;

        const distanceNum = parseFloat(distance);
        if (isNaN(distanceNum) || distanceNum <= 0) return;

        const inputDate = parseDate(date);
        if (!inputDate) {
            alert('Введите дату в формате дд.мм.гггг');
            return;
        }

        const formattedDate = date;

        const existingTrainingIndex = trainings.findIndex(t => t.date === formattedDate);

        if (existingTrainingIndex !== -1) {
            const updatedTrainings = [...trainings];
            updatedTrainings[existingTrainingIndex].distance += distanceNum;
            setTrainings(updatedTrainings.sort((a, b) => parseDate(b.date)!.getTime() - parseDate(a.date)!.getTime()));
        } else {
            const newTraining: Training = {
                id: Date.now().toString(),
                date: formattedDate,
                distance: distanceNum
            };

            const updatedTrainings = [...trainings, newTraining];
            updatedTrainings.sort((a, b) => parseDate(b.date)!.getTime() - parseDate(a.date)!.getTime());
            setTrainings(updatedTrainings);
        }

        setDate('');
        setDistance('');
    };

    const handleDelete = (id: string) => {
        setTrainings(trainings.filter(training => training.id !== id));
    };

    return (
        <div className="app">
            <h1>Учёт тренировок</h1>

            <form className="form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="date">Дата (дд.мм.гггг)</label>
                    <input
                        type="text"
                        id="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        placeholder="дд.мм.гггг"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="distance">Пройдено км</label>
                    <input
                        type="number"
                        id="distance"
                        step="0.1"
                        min="0.1"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        placeholder="0.0"
                        required
                    />
                </div>

                <button type="submit" className="submit-btn">OK</button>
            </form>

            {trainings.length > 0 ? (
                <table className="training-table">
                    <thead>
                    <tr>
                        <th>Дата</th>
                        <th>Пройдено км</th>
                        <th>Действия</th>
                    </tr>
                    </thead>
                    <tbody>
                    {trainings.map(training => (
                        <tr key={training.id}>
                            <td>{training.date}</td>
                            <td>{training.distance.toFixed(1)}</td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(training.id)}
                                    title="Удалить"
                                >
                                    ✘
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            ) : (
                <p className="no-data">Нет данных о тренировках</p>
            )}
        </div>
    );
}

export default App;
