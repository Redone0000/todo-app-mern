import React from 'react'
import Navbar from '../../components/Navbar'
import styles from './Landing.module.css'
import { Link } from 'react-router-dom'
import landing from '../../assets/landing.jpg'

const Landing = () => {
  return (
    <div>
      <Navbar active={"accueil"}/>
      <div className={styles.landing__wrapper}>
        <div className={styles.landing__text}>
          <h1>Planifiez vos tâches quotidiennes avec <span className='primaryText'>ToDo</span></h1>
          <div className='btnWrapper'>
            <Link to="/register" className="primaryBtn">S’inscrire</Link>
            <Link to="/login" className="secondaryBtn">Se connecter</Link>
          </div>
          </div>
          <div className={styles.landing__img}>
            <img src={landing} alt="" />
          </div>      
      </div>
    </div>
  )
}

export default Landing