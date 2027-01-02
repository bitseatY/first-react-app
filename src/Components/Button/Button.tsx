import styles from './Button.module.css'
type ButtonProps={
    onClick:()=>void;
}

function Button({onClick}:ButtonProps){
    return <button className={styles.btn} onClick={onClick}>
         Welcome
    </button>
}
export default Button;