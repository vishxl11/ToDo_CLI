import { program } from "commander";
import fs, { writeFileSync } from 'fs' ;


const data=fs.readFileSync('todo.json',"utf-8") ;
const obj=JSON.parse(data) ;



program
    .name('Todo app cli')
    .description('A CLI application built with Commander.js')
    .version('1.0.0') ;

program 
    .command('add <task...>')
    .description('Add new task')
    .action((task)=>{
        const final=task.join(' ') ;
        obj.tasks.push(
            {
                id:obj.tasks.length+1 ,
                task:final 
            } 
        ) ;
       
        
      writeFileSync('todo.json',JSON.stringify(obj, null, 2)) ;
        console.log(`Your task ${final} has been added sucessfully!!`) ;
    }
    ) ;

program 
    .command('list')
    .description('list down all the tasks') 
    .action(()=>{

        console.log("-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-") ;
        console.log() ;
         for(let i=0;i<obj.tasks.length;i++)
        {
         console.log(`${obj.tasks[i].id}. ${obj.tasks[i].task}`)
         }
         console.log() ;
        console.log("-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-") ;

    }) ;

program 
    .command('delete <id>')
    .description('delte the the task from the id') 
    .action((id)=>
    {  parseInt(id) ;
           if(id<0 || id>obj.tasks.length)
            {
                 console.log("Such id doesn't exist!! please enter the correct id ") ;
            }  
            else
            {
                console.log(`${obj.tasks[id-1].task} deleted successfully !!!`) ;
                 obj.tasks.splice(id-1,1) ;
                 for(let i=id-1;i<obj.tasks.length;i++)
                 {
                     obj.tasks[i].id=(i+1) ;
                 }
                  writeFileSync('todo.json',JSON.stringify(obj, null, 2)) ;

            } 
    })


 program.parse() ;


// const options=program.opts() ;
