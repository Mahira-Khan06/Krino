import http from 'node:http';
http.createServer(async(req,res)=>{
 for await(const c of req){}
 res.setHeader("Content-Type","application/json");
 const result={reliability:'Fixture',relevance:'Fixture',contradictions:'Fixture',probative:'Fixture',legalInsight:'Fixture',intent:'Fixture',liability:'Fixture',outcome:'Fixture',insight:'Fixture',title:'Fixture',content:['Fixture'],analysis:'Fixture',tip:'Fixture',skills:{legalReasoning:60,argumentStructure:70,evidenceEvaluation:85,lawInterpretation:75,witnessAnalysis:90,ethics:80},irac:{issue:80,rule:60,application:80,conclusion:100},judgeComment:'Check the timing.',missedPoints:[]};
 res.end(JSON.stringify({choices:[{message:{content:JSON.stringify(result)}}]}));
}).listen(6721,'127.0.0.1');
