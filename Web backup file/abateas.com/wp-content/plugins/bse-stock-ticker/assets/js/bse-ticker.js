/* BSE Stock Ticker v2 — Frontend JS
   AJAX live refresh for: [bse_stock] card, [bse_stocks] grid/rate, [bse_ticker]
   ------------------------------------------------------------------ */
(function () {
    'use strict';

    const { ajaxUrl, nonce } = window.BSETicker || {};
    if ( ! ajaxUrl || ! nonce ) return;

    /* ------------------------------------------------------------------
       Helpers
       ------------------------------------------------------------------ */
    function fmt( n, dec = 2 ) {
        return Number( n ).toLocaleString( 'en-IN', {
            minimumFractionDigits: dec,
            maximumFractionDigits: dec,
        } );
    }

    function fmtVol( v ) {
        v = parseInt( v, 10 );
        if ( v >= 10000000 ) return ( v / 10000000 ).toFixed( 2 ) + ' Cr';
        if ( v >= 100000 )   return ( v / 100000 ).toFixed( 2 ) + ' L';
        if ( v >= 1000 )     return ( v / 1000 ).toFixed( 2 ) + 'K';
        return v.toLocaleString( 'en-IN' );
    }

    const arrow = d => d.direction === 'up' ? '▲' : '▼';
    const sign  = n => n >= 0 ? '+' : '';
    const dir   = d => d.direction === 'up' ? 'bse-up' : 'bse-down';

    async function fetchQuotes( symbols ) {
        const body = new URLSearchParams({
            action:  'bse_refresh_stocks',
            nonce:   nonce,
            symbols: symbols.join( ',' ),
        });
        const res  = await fetch( ajaxUrl, { method: 'POST', body } );
        const json = await res.json();
        if ( ! json.success ) throw new Error( json.data || 'Refresh failed' );
        return json.data; // { SYM: { ... } }
    }

    /* ------------------------------------------------------------------
       1. Single stock card — [bse_stock]
       ------------------------------------------------------------------ */
    function updateCard( card, q ) {
        const priceEl  = card.querySelector( '.bse-price' );
        const changeEl = card.querySelector( '.bse-change' );

        if ( priceEl )  priceEl.textContent = '₹' + fmt( q.price );

        if ( changeEl ) {
            changeEl.className = 'bse-change ' + dir( q );
            changeEl.innerHTML =
                arrow( q ) + ' ' + sign( q.change ) + fmt( q.change ) +
                ' <span class="bse-pct">(' + sign( q.change_pct ) + fmt( q.change_pct ) + '%)</span>';
        }

        const metaMap = {
            'Open':       '₹' + fmt( q.open ),
            'Prev Close': '₹' + fmt( q.prev_close ),
            'Day High':   '₹' + fmt( q.day_high ),
            'Day Low':    '₹' + fmt( q.day_low ),
            '52W High':   '₹' + fmt( q['52w_high'] ),
            '52W Low':    '₹' + fmt( q['52w_low'] ),
            'Volume':     fmtVol( q.volume ),
        };
        card.querySelectorAll( '.bse-meta-row' ).forEach( row => {
            const label = row.querySelector( '.bse-meta-label' );
            const val   = row.querySelector( '.bse-meta-val' );
            if ( label && val ) {
                const mapped = metaMap[ label.textContent.trim() ];
                if ( mapped ) val.textContent = mapped;
            }
        } );

        const updEl = card.querySelector( '.bse-updated' );
        if ( updEl ) updEl.textContent = 'Updated: ' + ( q.fetched_at || new Date().toLocaleTimeString( 'en-IN' ) );

        card.classList.add( 'bse-shimmer' );
        setTimeout( () => card.classList.remove( 'bse-shimmer' ), 700 );
    }

    function initCards() {
        document.querySelectorAll( '.bse-stock-card[data-refresh]' ).forEach( card => {
            const sym    = card.dataset.symbol;
            const intSec = parseInt( card.dataset.refresh, 10 );
            const btn    = card.querySelector( '.bse-refresh-btn' );

            async function doRefresh() {
                if ( btn ) btn.classList.add( 'bse-loading' );
                try {
                    const data = await fetchQuotes( [ sym ] );
                    if ( data[ sym ] ) updateCard( card, data[ sym ] );
                } catch ( e ) {
                    console.warn( '[BSE] Card refresh error:', e );
                } finally {
                    if ( btn ) btn.classList.remove( 'bse-loading' );
                }
            }

            if ( btn ) btn.addEventListener( 'click', doRefresh );
            if ( intSec > 0 ) setInterval( doRefresh, intSec * 1000 );
        } );
    }

    /* ------------------------------------------------------------------
       2. Grid layout — [bse_stocks layout="grid"]
       ------------------------------------------------------------------ */
    function updateGridItem( item, q ) {
        const priceEl  = item.querySelector( '.bse-gi-price' );
        const changeEl = item.querySelector( '.bse-gi-change' );
        const metaEl   = item.querySelector( '.bse-gi-meta' );

        if ( priceEl )  priceEl.textContent = '₹' + fmt( q.price );

        if ( changeEl ) {
            changeEl.className   = 'bse-gi-change ' + dir( q );
            changeEl.textContent =
                arrow( q ) + ' ' + sign( q.change ) + fmt( q.change ) +
                ' (' + sign( q.change_pct ) + fmt( q.change_pct ) + '%)';
        }

        if ( metaEl ) {
            metaEl.innerHTML =
                '<span>H ₹' + fmt( q.day_high ) + '</span>' +
                '<span>L ₹' + fmt( q.day_low  ) + '</span>' +
                '<span>Vol ' + fmtVol( q.volume ) + '</span>';
        }

        item.classList.add( 'bse-shimmer' );
        setTimeout( () => item.classList.remove( 'bse-shimmer' ), 700 );
    }

    /* ------------------------------------------------------------------
       3. Rate table — [bse_stocks layout="rate"]
       ------------------------------------------------------------------ */
    function updateRateRow( row, q ) {
        const priceEl  = row.querySelector( '.bse-rate-price' );
        const cells    = row.querySelectorAll( 'td' );

        if ( priceEl ) priceEl.textContent = '₹' + fmt( q.price );

        // change cell (4th td, index 3)
        if ( cells[3] ) {
            cells[3].className   = 'bse-num ' + dir( q );
            cells[3].textContent = arrow( q ) + ' ' + sign( q.change ) + fmt( q.change );
        }
        // % change cell (5th td, index 4)
        if ( cells[4] ) {
            cells[4].className   = 'bse-num ' + dir( q );
            cells[4].textContent = sign( q.change_pct ) + fmt( q.change_pct ) + '%';
        }
        // volume cell (6th td, index 5)
        if ( cells[5] ) {
            cells[5].textContent = fmtVol( q.volume );
        }

        row.classList.add( 'bse-shimmer' );
        setTimeout( () => row.classList.remove( 'bse-shimmer' ), 700 );
    }

    function initStocksWrap() {
        document.querySelectorAll( '.bse-grid-wrap[data-refresh], .bse-rate-wrap[data-refresh]' ).forEach( wrap => {
            const symbolsStr = wrap.dataset.symbols;
            const intSec     = parseInt( wrap.dataset.refresh, 10 );
            if ( ! symbolsStr || intSec <= 0 ) return;

            const symbols   = symbolsStr.split( ',' ).map( s => s.trim() ).filter( Boolean );
            const isGrid    = wrap.classList.contains( 'bse-grid-wrap' );

            async function doRefresh() {
                try {
                    const data = await fetchQuotes( symbols );
                    symbols.forEach( sym => {
                        const q = data[ sym ];
                        if ( ! q ) return;
                        if ( isGrid ) {
                            const item = wrap.querySelector( `.bse-grid-item[data-sym="${sym}"]` );
                            if ( item ) updateGridItem( item, q );
                        } else {
                            const row = wrap.querySelector( `tr[data-sym="${sym}"]` );
                            if ( row ) updateRateRow( row, q );
                        }
                    } );
                } catch ( e ) {
                    console.warn( '[BSE] Stocks refresh error:', e );
                }
            }

            setInterval( doRefresh, intSec * 1000 );
        } );
    }

    /* ------------------------------------------------------------------
       4. Ticker bar — [bse_ticker]
       ------------------------------------------------------------------ */
    function updateTickerItems( track, sym, q ) {
        track.querySelectorAll( `.bse-ticker-item[data-sym="${sym}"]` ).forEach( item => {
            const priceEl = item.querySelector( '.bse-ticker-price' );
            const chgEl   = item.querySelector( '.bse-ticker-chg' );
            if ( priceEl ) priceEl.textContent = '₹' + fmt( q.price );
            if ( chgEl )   {
                chgEl.className   = 'bse-ticker-chg ' + dir( q );
                chgEl.textContent = arrow( q ) + ' ' + sign( q.change_pct ) + fmt( q.change_pct ) + '%';
            }
        } );
    }

    function initTickers() {
        document.querySelectorAll( '.bse-ticker-wrap[data-refresh]' ).forEach( ticker => {
            const symbolsStr = ticker.dataset.symbols;
            const intSec     = parseInt( ticker.dataset.refresh, 10 );
            if ( ! symbolsStr || intSec <= 0 ) return;

            const symbols = symbolsStr.split( ',' ).map( s => s.trim() ).filter( Boolean );
            const track   = ticker.querySelector( '.bse-ticker-track' );
            if ( ! track ) return;

            async function doRefresh() {
                try {
                    const data = await fetchQuotes( symbols );
                    symbols.forEach( sym => {
                        if ( data[ sym ] ) updateTickerItems( track, sym, data[ sym ] );
                    } );
                } catch ( e ) {
                    console.warn( '[BSE] Ticker refresh error:', e );
                }
            }

            setInterval( doRefresh, intSec * 1000 );
        } );
    }

    /* ------------------------------------------------------------------
       Init
       ------------------------------------------------------------------ */
    document.addEventListener( 'DOMContentLoaded', () => {
        initCards();
        initStocksWrap();
        initTickers();
    } );

}() );
