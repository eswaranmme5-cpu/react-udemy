import one from '../img/download1.jpg'
import two from '../img/images - Copy.jpg'
import three from '../img/images1.jpg'
import four from '../img/images.png'

function Recomented() {
  return (
    <div class="recomented">
      <h1 class="recomented_title">recomented for you</h1>
      <p>pick the best fit </p>
      <div class="recomented_container">

        <div class="course_card">
          <img src={one} alt="" />
          <p>2023 python data </p>
          <p>visualition metarclass</p>
          <p>col steale</p>
          <p>4.5 ⭐⭐⭐⭐</p>
          <p>$499 <del>$999</del></p>

        </div>

        <div class="course_card">
          <img src={two} alt="" />
          <p>web development </p>
          <p>bootcamp 2023|advance</p>
          <p>col steale</p>
          <p>4.9 ⭐⭐⭐⭐⭐</p>
          <p>$499 <del>$999</del></p>

        </div>

        <div class="course_card">
          <img src={three} alt="" />
          <p>SQL development</p>
          <p>update in 2014 | latest</p>
          <p>col steale</p>
          <p>4.2 ⭐⭐⭐⭐</p>
          <p>$499 <del>$999</del></p>

        </div>

        <div class="course_card">
          <img src={four} alt="" />
          <p>coding vs programming</p>
          <p>select the path</p>
          <p>col steale</p>
          <p>3.4 ⭐⭐⭐</p>
          <p>$499 <del>$999</del></p>

        </div>

      </div>

    </div>

  )
}

export default Recomented