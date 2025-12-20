//Just a lil test

class Random {
  getInfo() {
    return {
      id: 'BetterRandomValuesByDDD',
      name: 'Better Random Values',
      blocks: [
        {
          opcode: 'Randombool',
          blockType: Scratch.BlockType.BOOLEAN,
          text: 'Random true/false'
        }
      ]
    };
  }
  

  
  Randombool() {
    let returnval;
    returnval = false;
    if (Math.floor(Math.random() * 2) == 0) {
     returnval = "true";
    }
    else if (Math.floor(Math.random() * 2) == 1) {
     returnval = 'false'
    }
    return returnval
  }
}


Scratch.extensions.register(new Random());
