import React, { useState } from 'react'
import styles from "./style/Styles.module.css"

const TaskForm = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [difficuly, setDifficulty] = useState("easy");
    const [deadline, setDeadline] = useState("")

    const handleSumbit =(e: React.FormEvent) =>{
        e.preventDefault();

        const newTask = {
            title,
            description,
            difficuly,
            deadline,
        }
    }
  return (
    <form onSubmit={handleSumbit} className={styles.container}>
        <div className={styles.formGroup}>
            <label>Название задачи</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required/>
        </div>

        <div className={styles.formGroup}>
            <label >Описание</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        </div>

        <div className={styles.formGroup}>
            <label>Сложность</label>
            <select value={difficuly} onChange={(e) => setDifficulty(e.target.value)} required>
                <option value="easy">Лёгкая</option>
                <option value="medium">Средняя</option>
                <option value="hard">Высокая</option>
            </select>
        </div>

        <div className={styles.formGroup}>
            <label>Дата выпонелнения </label>
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
        </div>

        <button className={styles.saveBtn} type="submit">Сохранить</button>
    </form>
  )
}

export default TaskForm