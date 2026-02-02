import utils from 'util';
import  child_process  from 'child_process';



export const execPromisified = utils.promisify(child_process.exec)