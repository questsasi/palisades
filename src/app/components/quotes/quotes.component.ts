import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-quotes',
  templateUrl: './quotes.component.html',
  styleUrls: ['./quotes.component.scss']
})
export class QuotesComponent implements OnInit {

  quotes = [
    {
      "quote": "Too many people spend money they earned, to buy things they don't want, to impress people that they don't like.",
      "author": "Will Rogers",
    }, {
      "quote": "It's how you deal with failure that determines how you achieve success.",
      "author": "David Feherty"
    }, {
      "quote": "Money is a terrible master but an excellent servant.",
      "author": "P.T. Barnum"
    }, {
      "quote": "The most difficult thing is the decision to act, the rest is merely tenacity.",
      "author": "Amelia Earhart"
    }, {
      "quote": "Beware of little expenses; a small leak will sink a great ship.",
      "author": "Benjamin Franklin"
    }, {
      "quote": "You cannot escape the responsibility of tomorrow by evading it today.",
      "author": "Abraham Lincoln"
    }, {
      "quote": "The desire of gold is not for gold. It is for the means of freedom and benefit.",
      "author": "Ralph Waldo Emerson"
    }, {
      "quote": "To contract new debts is not the way to pay old ones.",
      "author": "George Washington"
    }, {
      "quote": "Fortune befriends the bold.",
      "author": "Emily Dickinson"
    }, {
      "quote": "When prosperity comes, do not use all of it.",
      "author": "Confucius"
    }, {
      "quote": "Do the best you can, and don’t take life too serious.",
      "author": "Will Rogers"
    }, {
      "quote": "An investment in knowledge pays the best interest.",
      "author": "Benjamin Franklin"
    }, {
      "quote": "You try to be greedy when others are fearful. And you try to be fearful when others are greedy. ",
      "author": "Warren Buffett"
    }, {
      "quote": "I never attempt to make money on the stock market. I buy on the assumption that they could close the market the next day and not reopen it for ten years.",
      "author": "Warren Buffett"
    }, {
      "quote": "A nickel ain't worth a dime anymore.",
      "author": "Yogi Berra"
    }, {
      "quote": "Formal education will make you a living; self-education will make you a fortune.",
      "author": "Jim Rohn"
    }, {
      "quote": "He who loses money, loses much; He who loses a friend, loses much more; He who loses faith, loses all.",
      "author": "Eleanor Roosevelt"
    }, {
      "quote": "Happiness is not in the mere possession of money; it lies in the joy of achievement, in the thrill of creative effort.",
      "author": "Franklin D. Roosevelt"
    }, {
      "quote": "If all the economists were laid end to end, they’d never reach a conclusion.",
      "author": "George Bernard Shaw"
    }, {
      "quote": "How many millionaires do you know who have become wealthy by investing in savings accounts? I rest my case.",
      "author": "Robert G. Allen"
    }, {
      "quote": "I made my money the old-fashioned way. I was very nice to a wealthy relative right before he died.",
      "author": "Malcolm Forbes"
    }, {
      "quote": "Innovation distinguishes between a leader and a follower.",
      "author": "Steve Jobs"
    }, {
      "quote": "The real measure of your wealth is how much you'd be worth if you lost all your money.",
      "author": "Anonymous"
    }, {
      "quote": "Money is a terrible master but an excellent servant.",
      "author": "P.T. Barnum"
    }, {
      "quote": "Try to save something while your salary is small; it’s impossible to save after you begin to earn more.",
      "author": "Jack Benny"
    }, {
      "quote": "Wealth is the ability to fully experience life.",
      "author": "Henry David Thoreau"
    }, {
      "quote": "The individual investor should act consistently as an investor and not as a speculator.",
      "author": "Ben Graham"
    }, {
      "quote": "I’m a great believer in luck, and I find the harder I work the more I have of it.",
      "author": "Thomas Jefferson"
    }, {
      "quote": "Investing should be more like watching paint dry or watching grass grow. If you want excitement, take $800 and go to Las Vegas.",
      "author": "Paul Samuelson"
    }, {
      "quote": "Every time you borrow money, you're robbing your future self.",
      "author": "Nathan W. Morris"
    }, {
      "quote": "Never spend your money before you have it.",
      "author": "Thomas Jefferson"
    }
  ]
  todaysQuote: any = ";"
  constructor() { }

  ngOnInit(): void {
    let todaysDate = new Date().getDate();
    this.todaysQuote = this.quotes[todaysDate - 1];
  }
  

}
