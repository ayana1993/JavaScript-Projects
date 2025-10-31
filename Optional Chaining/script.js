const people=[
  {
    name:"John",
    age:20,
    location:{
      state:"Arizona",
      country:"USA",
      contact:{
        phone:+325465465
      }
    }
  },
  {
    name:"Adam",
    age:25,
    Location:{
      state:"Melbourne"
    }
  },
  {
    name:"Jane",
    age:26
  }
];

people.map((person)=>{
  console.log(`${person.name} - ${person?.location?.contact?.phone||"N/A"}`);
});