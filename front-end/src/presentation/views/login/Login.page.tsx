import React, { useState } from 'react';
import styles from './style/Styles.module.css';
import { MdOutlineEmail } from 'react-icons/md';
import { RiLockPasswordLine } from 'react-icons/ri';
import { FaRegUser } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { useAuthHook } from '@/data/hook/auth/AuthHook';

const Login = () => {
  const [IsRegister, setIsRegister] = useState(true);
  const navigate = useNavigate();
  const { login } = useAuthHook();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      await login({ identifier: email, password });
      navigate('/home');
    } catch (error) {
      console.error('Login failed:', error);
      // Handle login error (e.g., show an error message)
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <div className={styles.logoBox}>
          <div className={styles.logo}>
            <span>TP</span>
          </div>
          <div className={styles.logoText}>
            <span>TaskPoints</span>
            <p>Gamify your productivity</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {IsRegister && (
            <div className={styles.FormGroup}>
              <label htmlFor="username">Имя</label>
              <div className={styles.GroupInput}>
                <FaRegUser />
                <input id="username" name="username" type="text" required placeholder="Ваше имя" />
              </div>
            </div>
          )}

          <div className={styles.FormGroup}>
            <label htmlFor="email">Почта</label>
            <div className={styles.GroupInput}>
              <MdOutlineEmail />
              <input id="email" name="email" type="email" required placeholder="test@gmail.com" />
            </div>
          </div>

          <div className={styles.FormGroup}>
            <label htmlFor="password">Пароль</label>
            <div className={styles.GroupInput}>
              <RiLockPasswordLine />
              <input id="password" name="password" type="password" required placeholder="Введите пароль" />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn}>
            {IsRegister ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </form>
        <div className={styles.toggle}>
          {IsRegister ? (
            <p>Уже есть аккаунт?{" "}
            <button type='button' className={styles.toggleBtn} onClick={() => setIsRegister(false)}>Войти</button>
            </p>
          ) : (
            <p>Нету аккаунта?{" "}
              <button type='button' className={styles.toggleBtn} onClick={() => setIsRegister(true)}>Зарегистрироваться</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
