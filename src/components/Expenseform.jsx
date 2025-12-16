import React, { useState } from 'react'

export default function Expenseform(){
  const [expensename, setExpensename] = useState('');
  const formHandler = (e) => {
    e.preventDefault();
    console.log(expensename);
    setExpensename('');
  };

  return (
    <div>
      <form onSubmit={formHandler} className='form-style2'>
        <input
          type="text"
          placeholder="Expense Name"
          name="expensename"
          value={expensename}
          onChange={(e) => setExpensename(e.target.value)}
        />
        <button type='submit' className="btn mt-2 w-100">Save</button>
      </form>
    </div>
  );
}



