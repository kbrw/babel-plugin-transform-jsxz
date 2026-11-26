var other = function () {
  var styles = ["red", "blue"];
  return <mybody toto={"mama" + "titi"}>
  <div className="l1">
    Hello l1
    <div className="l2">
      Hello l2
      <aaaa className="l3" tt={"bb" + "cc"}>me</aaaa>
    </div>
  </div>
  <div className="l11" to="merde">
        hello you
        <p>first childrenz</p>
        
    Hello l11
    <p>COucou<span>arnaud</span></p>
  
        <p>second childrenz</p>
        <div>
    Hello l11
    <p>COucou<span>arnaud</span></p>
  </div>
        <p>third childrenz</p>
        <div>{[<a></a>, ["\n    Hello l11\n    ", <p>COucou<span>arnaud</span></p>, "\n  "]]}</div>
        <p>fourth childrenz</p>
        <div>{function () {
          return ["\n    Hello l11\n    ", <p>COucou<span>arnaud</span></p>, "\n  "];
        }()}</div>
        <p className="l3" tt="bb" style={{
        webkitTransformation: 43,
        color: "white"
      }}>
      </p>
      </div>
  <ul className="l111">
    <li className={styles[0]}><span>Bonjour</span></li>
    <li className={styles[1]}><span>Ça va ?</span></li>
  </ul>
</mybody>;
};
