/* Native Illustrator save helper; source PDFs are working scale 1:10.
   Run inside Illustrator after extracting one complete stage template ZIP.
   Never rasterize, fit, recolor, flatten or invent cut paths. */
#target illustrator
(function () {
    var root = File($.fileName).parent;
    var mf = new File(root.fsName + '/manifest.json');
    if (!mf.exists) throw new Error('Keep this script beside manifest.json and artwork PDFs.');
    mf.open('r'); var raw=mf.read(); mf.close();
    var data = typeof JSON !== 'undefined' ? JSON.parse(raw) : eval('('+raw+')');
    var output = new Folder(root.fsName + '/Native-Illustrator');
    if (output.exists) throw new Error('Native-Illustrator already exists. Rename it before running again; existing files will not be overwritten.');
    if (!output.create()) throw new Error('Cannot create Native-Illustrator folder.');
    var master = null, finished = [], imported = null;
    function guideLayer(doc, name) {
        var layer = doc.layers.add(); layer.name = name; layer.printable = false; return layer;
    }
    function rectangle(layer, box, allowance) {
        var path = layer.pathItems.rectangle(box[1] + allowance, box[0] - allowance, box[2]-box[0]+2*allowance, box[1]-box[3]+2*allowance);
        path.filled = false; path.stroked = false; path.guides = true;
        return path;
    }
    function nameItems(group, prefix) {
        for (var n=0; n<group.pageItems.length; n++) {
            var item=group.pageItems[n];
            if (item.parent !== group) continue;
            item.name=prefix+' · '+item.typename+' '+(n+1);
            if (item.typename === 'GroupItem') nameItems(item, item.name);
        }
    }
    function guides(doc, piece, box) {
        var trim=guideLayer(doc, piece.key+' · TRIM ENVELOPE (not die line)'); rectangle(trim,box,0);trim.locked=true;
        var bleed=guideLayer(doc,piece.key+' · BLEED GUIDE '+(data.bleedIn === null ? 'UNCONFIRMED' : data.bleedIn+' in physical'));
        if (data.bleedIn !== null) rectangle(bleed,box,data.bleedIn*72/data.workingScale);
        bleed.locked=true;
        var extension=doc.layers.add();extension.name=piece.key+' · BLEED ARTWORK — designer to extend';
    }
    function save(doc, name) {
        var opts=new IllustratorSaveOptions();opts.pdfCompatible=true;opts.compressed=true;
        doc.saveAs(new File(output.fsName+'/'+name),opts);
    }
    try {
        for(var i=0;i<data.pieces.length;i++) {
            var piece=data.pieces[i];
            var input=new File(root.fsName+'/'+piece.artworkFile);
            if(!input.exists) throw new Error('Missing artwork PDF: '+piece.artworkFile);
            app.preferences.PDFFileOptions.pageToOpen=1;
            imported=app.open(input);
            var src=imported.artboards[0].artboardRect;
            var w=src[2]-src[0],h=src[1]-src[3];
            var ew=piece.physicalWidthIn*72/data.workingScale,eh=piece.physicalHeightIn*72/data.workingScale;
            if(Math.abs(w-ew)>.1 || Math.abs(h-eh)>.1) throw new Error('Imported dimensions disagree for '+piece.key+'. Nothing was resized.');
            if(imported.pageItems.length===0) throw new Error('No editable artwork imported for '+piece.key);
            var artwork=imported.layers.add();artwork.name=piece.key+' · ARTWORK';
            var group=artwork.groupItems.add();group.name=piece.label;
            var roots=[];
            for(var j=0;j<imported.pageItems.length;j++) {var item=imported.pageItems[j];if(item!==group && item.parent.typename==='Layer' && item.layer!==artwork) roots.push(item);}
            for(var j=roots.length-1;j>=0;j--) roots[j].move(group,ElementPlacement.PLACEATBEGINNING);
            nameItems(group,piece.key);
            imported.artboards[0].name=piece.key+' · '+piece.physicalWidthIn+' × '+piece.physicalHeightIn+' in · 1:10';
            if(master===null) master=app.documents.add(imported.documentColorSpace,100,100);
            var x=(i%4)*3000,y=-Math.floor(i/4)*2000;
            var box=[x,y,x+w,y-h];
            if(i===0) master.artboards[0].artboardRect=box; else master.artboards.add(box);
            master.artboards[i].name=imported.artboards[0].name;
            var layer=master.layers.add();layer.name=piece.key+' · ARTWORK';
            var duplicate=group.duplicate(layer,ElementPlacement.PLACEATBEGINNING);
            duplicate.translate(x-src[0],y-src[1]);
            guides(master,piece,box);guides(imported,piece,src);
            save(imported,piece.nativeFile);finished.push(piece.nativeFile);
            imported.close(SaveOptions.DONOTSAVECHANGES);imported=null;
        }
        if(master===null) throw new Error('No master created.');
        save(master,data.nativeMasterFile);
        alert('Saved '+finished.length+' native individual .ai files and one eight-artboard master at 1:10. Review vectors, trim and pending bleed artwork/die lines in Illustrator before print.');
    } catch(error) {
        if(imported!==null) imported.close(SaveOptions.DONOTSAVECHANGES);
        alert('Stopped: '+error.message+'\nPartial files, if any, stay in Native-Illustrator. No print-ready claim.');
        throw error;
    }
}());