
// ek component se dusre component me data pass karne ke liye props ka use kiya jata hai.

function Props({name, age, mobile}) {

    console.log(name, age, mobile);

  return (
    <div>
      <h1>Props Example</h1>
    </div>
  );
}

export default Props;