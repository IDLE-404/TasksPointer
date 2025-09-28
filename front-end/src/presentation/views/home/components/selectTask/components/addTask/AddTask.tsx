
import { useState } from 'react'
import Search from '../search/Search'
import styles from './style/Styles.module.css'
import Modal from '../modal/Modal'
import TaskForm from '../taskForm/TaskForm'


const AddTask = () => {

  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className={styles.container}>
      <div className={styles.titleContainer}>
        <div className={styles.titleText}>
          <span>Your Tasks</span>
          <p>0 tasks</p>
        </div>
        <button className={styles.buttonAdd} onClick={() => setIsOpen (true)}>+ Add Task</button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <TaskForm />
        </Modal>
      </div>

      <div className={styles.filter}>
        <div className={styles.search}>
          <Search />
        </div>
      </div>
    </div>
  )
}

export default AddTask