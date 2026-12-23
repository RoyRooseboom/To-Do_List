import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ToDo_List');

  maxNumberOfRows = 6;

  todoListItems: string[] = [];
  todoItem = "";

  itemChecked: boolean[] = [];

  addListItem() {
    if(this.todoListItems.length > 0 && this.todoListItems.length <= this.maxNumberOfRows) {
      this.addListItemOnSpot();
    }
    else if (this.todoListItems.length == 0) {
      this.todoListItems.push(this.todoItem);
    }

    this.todoItem = "";
  }

  deleteItem(itemToDelete: number) {
    this.todoListItems.splice(itemToDelete, 1, "");
    this.itemChecked[itemToDelete] = false;
  }

  addListItemOnSpot() {
    let itemToegevoegd = false;

    for(let i = 0; i < this.maxNumberOfRows; i++) {
      if(this.todoListItems[i] == "") {
        this.todoListItems.splice(i, 1, this.todoItem);
        itemToegevoegd = true;
        break;
      }
    }

    if(itemToegevoegd == false && this.todoListItems.length < this.maxNumberOfRows) {
      this.todoListItems.push(this.todoItem);
    }
  }
}
