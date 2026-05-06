

function Navbar() {
  return (
    // navbar

    <div className="navbar">

      <div className="navbar__s1">
        <div class="navbar__s1-title"> <h1>Udemy</h1></div>

      </div>
      <div class="navbar__s2">
        <i class="fa-solid fa-magnifying-glass" style={{ color: " rgb(1, 5, 12)" }}></i>
        <input type="text" placeholder="search ur questions" />

      </div >
      <div class="navbar__s3">

        <p>courses</p>
        <p>my learning</p>
        <i class="fa-solid fa-cart-shopping" style={{ color: " rgb(1, 5, 12)" }}></i>
        <i class="fa-solid fa-bell" style={{ color: " rgb(1, 5, 12)" }}></i>
        <i class="fa-solid fa-user" style={{ color: " rgb(1, 5, 12)" }}></i>

      </div>



    </div>
  );
};

export default Navbar